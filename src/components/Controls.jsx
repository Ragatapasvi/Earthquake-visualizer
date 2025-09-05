export default function Controls({ period, setPeriod, minMag, setMinMag, onFit }) {
  return (
    <div className="flex flex-wrap items-center gap-3 p-3">
      <label className="text-sm">
        <span className="mr-2 opacity-80">Time window</span>
        <select
          className="rounded-xl bg-slate-800 p-2 outline-none focus:ring-2 focus:ring-sky-500"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="day">Past Day</option>
          <option value="week">Past Week</option>
          <option value="month">Past Month</option>
        </select>
      </label>

      <label className="text-sm">
        <span className="mr-2 opacity-80">Min magnitude</span>
        <input
          type="range"
          min={0}
          max={7}
          step={0.1}
          value={minMag}
          onChange={(e) => setMinMag(parseFloat(e.target.value))}
        />
        <span className="ml-2 tabular-nums">{minMag.toFixed(1)}</span>
      </label>

      <button
        onClick={onFit}
        className="rounded-2xl bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
        aria-label="Fit map to earthquakes"
      >
        Fit to Data
      </button>
    </div>
  )
}
