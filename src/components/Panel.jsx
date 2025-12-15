export default function Panel({ title, children }) {
  return (
    <div className="bg-arc-navy-900 rounded-2xl p-4 shadow-lg">
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      <div className="space-y-2">
        {children}
      </div>
    </div>
  );
}