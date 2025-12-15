export default function Header({ account, balance, isConnecting, connectWallet }) {
  // Sử dụng một biến để format balance rõ ràng hơn
  const formattedBalance = balance ? parseFloat(balance).toFixed(2) : '0.00';

  return (
    <header className="flex items-center justify-between mb-8 border-b border-neutral-800 pb-4">
      <div>
        <h1 className="text-3xl font-extrabold text-purple-400"> {/* Đổi indigo-400 -> purple-400 */}
          ARC M2M Payment
        </h1>
        <p className="text-sm text-neutral-500 mt-1">
          Agentic Commerce · Machine-to-Machine · Onchain Arc
        </p>
      </div>

      <div className="flex items-center gap-3">
        {account ? (
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 text-xs rounded-full bg-purple-500/20 text-purple-400 font-mono tracking-wider"> {/* Đổi indigo-500/20 -> purple-500/20 */}
              {account.slice(0, 6)}...{account.slice(-4)}
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-emerald-500/20 text-emerald-400 font-bold">
              {formattedBalance} USDC
            </span>
          </div>
        ) : (
          <button
            onClick={connectWallet}
            disabled={isConnecting}
            className="px-5 py-2 text-sm font-semibold rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 transition-colors shadow-lg shadow-purple-900/50" // Đổi indigo-600/900 -> purple-600/900
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
        )}
      </div>
    </header>
  );
}