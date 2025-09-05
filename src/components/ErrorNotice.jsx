export default function ErrorNotice({ message }) {
  if (!message) return null
  return (
    <div className="m-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-red-200">
      <strong className="block">Something went wrong</strong>
      <span className="opacity-90">{message}</span>
    </div>
  )
}
