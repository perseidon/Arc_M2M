import Panel from './Panel';
import Item from './Item';

export default function MachineA({ signals }) {
  return (
    <Panel title="📡 Machine A - Signal Generator">
      {signals.length === 0 ? (
        <Item color="gray">
          <div className="text-neutral-400 text-center py-2">
            Generating signals...
          </div>
        </Item>
      ) : (
        signals.map((s, i) => (
          <Item key={i} color="purple"> {/* Đổi color="indigo" -> color="purple" */}
            <div className="grid grid-cols-2 gap-y-1">
              <span className="text-neutral-400">ID:</span>
              <span className="font-mono text-xs text-right">{s.id}</span>
              
              <span className="text-neutral-400">Value:</span>
              <span className="text-emerald-400 font-medium text-right">{s.value}</span>
              
              <span className="text-neutral-400">Cost:</span>
              <span className="text-purple-300 font-medium text-right">{s.cost} USDC</span> {/* Đổi indigo-300 -> purple-300 */}
            </div>
            <div className="text-xs text-neutral-500 mt-2 text-right">{s.time}</div>
          </Item>
        ))
      )}
    </Panel>
  );
}