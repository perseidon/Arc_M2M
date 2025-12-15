import { useState, useEffect } from 'react';
// viem đã được sử dụng đúng cách
import { formatUnits } from 'viem'; 
import { M2M_CONTRACT } from '../config/chain';
import { M2M_ABI } from '../config/abis';

export function useOnchainEvents(publicClient) {
  const [onchainEvents, setOnchainEvents] = useState([]);

  useEffect(() => {
    if (!publicClient) return;

    // Chú ý: Public Client có thể cần được truyền vào hook này một cách ổn định (ví dụ: qua useMemo)

    const unwatch = publicClient.watchContractEvent({
      address: M2M_CONTRACT,
      abi: M2M_ABI,
      eventName: 'InvoicePaid',
      onLogs(logs) {
        logs.forEach(log => {
          // Chỉ lấy 10 sự kiện mới nhất
          setOnchainEvents(prev => [{
            invoiceId: log.args.invoiceId,
            from: log.args.from,
            to: log.args.to,
            // Đảm bảo decimals là 6 cho USDC theo tiêu chuẩn Arc Testnet/USDC
            amount: formatUnits(log.args.amount, 6), 
            txHash: log.transactionHash,
            blockNumber: log.blockNumber,
            time: new Date().toLocaleTimeString()
          }, ...prev].slice(0, 10));
        });
      }
    });

    return () => unwatch();
  // Thêm publicClient vào dependency array để đảm bảo hiệu quả
  }, [publicClient]); 

  return onchainEvents;
}