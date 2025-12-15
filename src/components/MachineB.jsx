import Panel from './Panel';
import Item from './Item';
// Đảm bảo đường dẫn này chính xác
import { COST_THRESHOLD } from '../config/chain'; 

export default function MachineB({ decisions }) {
  return (
    <Panel title="🤖 Machine B - AI Decision Engine">
      {decisions.length === 0 ? (
        <Item color="gray">
          <div className="text-neutral-400 text-center py-2">
            Waiting for signals...
          </div>
        </Item>
      ) : (
        decisions.map((d, i) => (
          <Item key={i} color={d.accepted ? 'emerald' : 'red'}>
            <div className="flex justify-between items-center pb-1 border-b border-neutral-700/50">
              <span className="font-mono text-xs">{d.id}</span>
              <span className={`text-sm font-bold ${d.accepted ? 'text-emerald-400' : 'text-red-400'}`}>
                {d.accepted ? '✓ ACCEPT' : '✗ REJECT'}
              </span>
            </div>
            <div className="flex justify-between text-xs pt-1">
              <span>Cost: <span className="font-medium">{d.cost} USDC</span></span>
              <span className="text-neutral-500">Threshold: {COST_THRESHOLD}</span>
            </div>
            {d.accepted && (
              <div className="text-xs text-emerald-400 mt-2 font-medium">
                → Initiating payment flow...
              </div>
            )}
            <div className="text-xs text-neutral-500 mt-2 text-right">{d.time}</div>
          </Item>
        ))
      )}
    </Panel>
  );
}