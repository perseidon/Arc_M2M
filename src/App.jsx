import { useState } from 'react'; // <--- Bổ sung Import này
import { useWallet } from './hooks/useWallet';
import { usePayment } from './hooks/usePayment';
import { useOnchainEvents } from './hooks/useOnchainEvents';
import { useSimulation } from './hooks/useSimulation';
import Header from './components/Header';
import MachineA from './components/MachineA';
import MachineB from './components/MachineB';
import PaymentFlow from './components/PaymentFlow';
import OnchainEvents from './components/OnchainEvents';
import LandingPage from './components/LandingPage';

export default function App() {
  // <--- Khai báo State ở đây
  const [isStarted, setIsStarted] = useState(false); 
  
  const { 
    account, 
    walletClient, 
    publicClient, 
    balance, 
    isConnecting, 
    connectWallet,
    updateBalance 
  } = useWallet();

  const { payments, executePayment } = usePayment(
    account, 
    walletClient, 
    publicClient, 
    updateBalance
  );

  const onchainEvents = useOnchainEvents(publicClient);

  const { signals, decisions } = useSimulation(
    account, 
    walletClient, 
    executePayment
  );

  // Logic hiển thị Landing Page nếu chưa bắt đầu
  if (!isStarted) {
    return <LandingPage onStart={() => setIsStarted(true)} />; 
  }

  // Logic hiển thị ứng dụng chính
  return (
    <div className="min-h-screen bg-arc-dark-950 text-arc-dark-100 p-6">
      <Header 
        account={account}
        balance={balance}
        isConnecting={isConnecting}
        connectWallet={connectWallet}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MachineA signals={signals} />
        <MachineB decisions={decisions} />
        <PaymentFlow account={account} payments={payments} />
      </div>

      <div className="mt-6">
        <OnchainEvents events={onchainEvents} />
      </div>
    </div>
  );
}
