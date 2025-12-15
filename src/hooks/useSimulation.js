import { useState, useEffect } from 'react';
import { DEMO_INTERVAL, COST_THRESHOLD } from '../config/chain';

export function useSimulation(account, walletClient, executePayment) {
  const [signals, setSignals] = useState([]);
  const [decisions, setDecisions] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      // Tạo cost ngẫu nhiên từ 0.5 đến 2.5 USDC
      const cost = 0.1//(0.5 + Math.random() * 2).toFixed(2);
      const signal = {
        id: `INV-${Date.now()}`,
        value: (20 + Math.random() * 10).toFixed(2),
        cost: parseFloat(cost), // Đảm bảo cost là number
        time: new Date().toLocaleTimeString()
      };

      setSignals(prev => [signal, ...prev].slice(0, 5));

      // So sánh với threshold (1.5 USDC)
      const accepted = signal.cost < COST_THRESHOLD;
      setDecisions(prev => [{
        ...signal,
        accepted
      }, ...prev].slice(0, 5));

      if (accepted && account && walletClient) {
        executePayment(signal);
      }
    }, DEMO_INTERVAL);

    return () => clearInterval(timer);
  }, [account, walletClient, executePayment]);

  return {
    signals,
    decisions
  };
}