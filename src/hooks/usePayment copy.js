import { useState, useCallback } from 'react';
import { parseUnits } from 'viem';
import {
    PERMIT2_ADDRESS,
    M2M_CONTRACT,
    USDC_ADDRESS
} from '../config/chain';
import { USDC_ABI, M2M_ABI, PERMIT2_DOMAIN, PERMIT2_TYPES } from '../config/abis';

// Helper: Sleep function
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper: Retry with exponential backoff
async function retryWithBackoff(fn, maxRetries = 3, initialDelay = 1000) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            return await fn();
        } catch (error) {
            const is429 = error.message.includes('429') || error.message.includes('Too Many Requests');
            const isLastAttempt = i === maxRetries - 1;

            if (!is429 || isLastAttempt) {
                throw error;
            }

            const delay = initialDelay * Math.pow(2, i);
            console.log(`Rate limited. Retrying in ${delay}ms... (attempt ${i + 1}/${maxRetries})`);
            await sleep(delay);
        }
    }
}

export function usePayment(account, walletClient, publicClient, updateBalance) {
    const [payments, setPayments] = useState([]);

    // Add payment step
    const addPaymentStep = useCallback((step, color = 'gray') => {
        setPayments(prev => [{
            step,
            color,
            time: new Date().toLocaleTimeString()
        }, ...prev].slice(0, 8));
    }, []);

    // Execute payment
    const executePayment = useCallback(async (signal) => {
        if (!account || !walletClient || !publicClient) return;

        try {
            const amount = parseUnits(signal.cost.toString(), 6);

            // Step 1: Approve với retry
            addPaymentStep('Approving USDC to Permit2...', 'gray');

            const approveTx = await retryWithBackoff(async () => {
                return await walletClient.writeContract({
                    address: USDC_ADDRESS,
                    abi: USDC_ABI,
                    functionName: 'approve',
                    args: [PERMIT2_ADDRESS, amount],
                    account
                });
            });

            addPaymentStep('Waiting for approval confirmation...', 'gray');
            await retryWithBackoff(async () => {
                return await publicClient.waitForTransactionReceipt({ hash: approveTx });
            });

            addPaymentStep('✓ USDC approved', 'emerald');

            // Step 2: Sign Permit2
            addPaymentStep('Signing Permit2 message...', 'gray');
            const uniqueInput = `${signal.id}-${Date.now()}-${account}`;
            const nonceHash = keccak256(toBytes(uniqueInput));
            // Sử dụng 20 byte cuối của hash làm nonce, vì EVM nonces thường là uint256
            const nonce = BigInt(`0x${nonceHash.slice(-40)}`);
            const permit = {
                permitted: {
                    token: USDC_ADDRESS,
                    amount: amount
                },
                nonce: nonce,
                deadline: BigInt(Math.floor(Date.now() / 1000) + 3600)
            };

            const signature = await walletClient.signTypedData({
                account,
                domain: PERMIT2_DOMAIN,
                types: PERMIT2_TYPES,
                primaryType: 'PermitTransferFrom',
                message: permit
            });
            addPaymentStep('✓ Permit2 signed', 'emerald');

            // Step 3: Execute payment với retry
            addPaymentStep('Executing payment onchain...', 'indigo');

            const payTx = await retryWithBackoff(async () => {
                return await walletClient.writeContract({
                    address: M2M_CONTRACT,
                    abi: M2M_ABI,
                    functionName: 'payInvoiceWithPermit',
                    args: [
                        signal.id,
                        account,
                        USDC_ADDRESS,
                        amount,
                        permit,
                        signature
                    ],
                    account
                });
            });

            addPaymentStep('Waiting for confirmation...', 'indigo');
            const receipt = await retryWithBackoff(async () => {
                return await publicClient.waitForTransactionReceipt({ hash: payTx });
            });

            addPaymentStep(`✓ Confirmed: ${receipt.transactionHash.slice(0, 10)}...`, 'emerald');

            // Update balance
            await updateBalance();

        } catch (error) {
            console.error('Payment error:', error);

            // Hiển thị lỗi rõ ràng hơn
            let errorMsg = error.message;
            if (errorMsg.includes('429')) {
                errorMsg = 'Rate limit exceeded. Please try again later.';
            } else if (errorMsg.includes('User rejected')) {
                errorMsg = 'User rejected transaction';
            } else if (errorMsg.includes('insufficient funds')) {
                errorMsg = 'Insufficient funds';
            } else {
                errorMsg = errorMsg.slice(0, 50);
            }

            addPaymentStep(`✗ Failed: ${errorMsg}...`, 'red');
        }
    }, [account, walletClient, publicClient, addPaymentStep, updateBalance]);

    return {
        payments,
        executePayment
    };
}