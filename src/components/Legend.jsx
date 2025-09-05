export default function Legend() {
  const bins = [
    { c: "#22c55e", l: "< 2.0" },
    { c: "#ef4444", l: "2.0 – 2.9" },
    { c: "#f59e0b", l: "3.0 – 3.9" },
    { c: "#10b981", l: "4.0 – 4.9" },
    { c: "#0ea5e9", l: "5.0 – 5.9" },
    { c: "#1d4ed8", l: "6.0 – 6.9" },
    { c: "#6b21a8", l: "≥ 7.0" },
  ]
  return (
    <div className="pointer-events-auto rounded-2xl bg-slate-800/90 p-3 shadow-lg">
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">Magnitude</div>
      <ul className="space-y-1 text-sm">
        {bins.map((b) => (
          <li key={b.l} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: b.c }} />
            <span className="text-slate-200">{b.l}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
