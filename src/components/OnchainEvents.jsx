import Panel from './Panel';
import Item from './Item';

export default function OnchainEvents({ events }) {
  // Hàm trợ giúp để rút gọn địa chỉ
  const shortAddress = (address) => address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'N/A';
  const shortTxHash = (hash) => hash ? `${hash.slice(0, 10)}...` : 'N/A';

  return (
    <Panel title="⛓️ Onchain Events - Arc Chain">
      {events.length === 0 ? (
        <Item color="gray">
          <div className="text-neutral-400 text-center py-2">
            Listening for onchain events...
          </div>
        </Item>
      ) : (
        events.map((e, i) => (
          <Item key={i} color="purple"> {/* Đổi color="indigo" -> color="purple" */}
            <div className="grid grid-cols-2 gap-y-1">
              <span className="text-neutral-400">Invoice:</span>
              <span className="font-mono text-xs text-right">{e.invoiceId}</span>

              <span className="text-neutral-400">Amount:</span>
              <span className="text-emerald-400 text-right font-medium">{e.amount} USDC</span>
              
              <span className="text-neutral-400">From:</span>
              <span className="font-mono text-xs text-purple-300 text-right"> {/* Đổi indigo-300 -> purple-300 */}
                {shortAddress(e.from)}
              </span>

              <span className="text-neutral-400">To:</span>
              <span className="font-mono text-xs text-purple-300 text-right"> {/* Đổi indigo-300 -> purple-300 */}
                {shortAddress(e.to)}
              </span>

              <span className="text-neutral-400">Tx Hash:</span>
              <span className="font-mono text-xs text-purple-400 text-right"> {/* Đổi indigo-400 -> purple-400 */}
                {shortTxHash(e.txHash)}
              </span>
            </div>

            <div className="text-xs text-neutral-500 mt-2 text-right">
              Block: {e.blockNumber?.toString()} • {e.time}
            </div>
          </Item>
        ))
      )}
    </Panel>
  );
}