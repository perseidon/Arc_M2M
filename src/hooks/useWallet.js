import { useState, useEffect, useCallback } from 'react';
import { createPublicClient, createWalletClient, custom, http, formatUnits } from 'viem';
import { arcChain, USDC_ADDRESS } from '../config/chain';
import { USDC_ABI } from '../config/abis';

export function useWallet() {
  const [account, setAccount] = useState(null);
  const [walletClient, setWalletClient] = useState(null);
  const [publicClient, setPublicClient] = useState(null);
  const [balance, setBalance] = useState('0');
  const [isConnecting, setIsConnecting] = useState(false);

  // Initialize public client
  useEffect(() => {
    const client = createPublicClient({
      chain: arcChain,
      transport: http()
    });
    setPublicClient(client);
  }, []);

  // Update balance
  const updateBalance = useCallback(async () => {
    if (!publicClient || !account) return;
    try {
      const bal = await publicClient.readContract({
        address: USDC_ADDRESS,
        abi: USDC_ABI,
        functionName: 'balanceOf',
        args: [account]
      });
      setBalance(formatUnits(bal, 6));
    } catch (err) {
      console.error('Balance update error:', err);
    }
  }, [publicClient, account]);

  // Connect wallet
  const connectWallet = async () => {
    try {
      setIsConnecting(true);
      if (typeof window.ethereum === 'undefined') {
        alert('Please install MetaMask!');
        return;
      }

      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });
      
      const client = createWalletClient({
        chain: arcChain,
        transport: custom(window.ethereum)
      });
      
      setAccount(accounts[0]);
      setWalletClient(client);
      
      // Get balance
      if (publicClient) {
        try {
          const bal = await publicClient.readContract({
            address: USDC_ADDRESS,
            abi: USDC_ABI,
            functionName: 'balanceOf',
            args: [accounts[0]]
          });
          setBalance(formatUnits(bal, 6));
        } catch (err) {
          console.error('Balance error:', err);
        }
      }
    } catch (error) {
      console.error('Connect error:', error);
      alert('Failed to connect wallet');
    } finally {
      setIsConnecting(false);
    }
  };

  return {
    account,
    walletClient,
    publicClient,
    balance,
    isConnecting,
    connectWallet,
    updateBalance
  };
}