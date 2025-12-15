import Panel from './Panel';
import Item from './Item';

export default function PaymentFlow({ account, payments }) {
  return (
    <Panel title="💸 Payment Flow - Onchain">
      {!account ? (
        <Item color="amber">
          <div className="text-center py-2">
            <div className="text-amber-400 font-medium mb-1">
              Wallet Not Connected
            </div>
            <div className="text-xs text-neutral-400">
              Connect wallet to execute onchain payments
            </div>
          </div>
        </Item>
      ) : payments.length === 0 ? (
        <Item color="gray">
          <div className="text-neutral-400 text-center py-2">
            Waiting for accepted signals...
          </div>
        </Item>
      ) : (
        payments.map((p, i) => (
          // Thêm chỉ báo tiến trình
          <Item key={i} color={p.color || 'gray'}>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${p.color === 'emerald' ? 'bg-emerald-400' : p.color === 'red' ? 'bg-red-400' : 'bg-neutral-500'}`}></div>
                <span className="text-sm font-medium">{p.step}</span>
              </div>
              <span className="text-xs text-neutral-500">{p.time}</span>
            </div>
          </Item>
        ))
      )}
    </Panel>
  );
}