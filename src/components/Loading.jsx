export default function Loading({ label = "Loading…" }) {
  return (
    <div className="p-4 text-sm text-slate-300 animate-pulse" role="status" aria-live="polite">
      {label}
    </div>
  )
}
