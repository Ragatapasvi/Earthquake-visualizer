import { useEffect, useMemo, useRef, useState } from "react"
import Controls from "./components/Controls"
import MapView from "./components/MapView"
import Legend from "./components/Legend"
import Loading from "./components/Loading"
import ErrorNotice from "./components/ErrorNotice"
import { fetchEarthquakes, toQuake } from "./lib/usgs"

export default function App() {
  const [period, setPeriod] = useState("day")
  const [minMag, setMinMag] = useState(2.0)
  const [quakes, setQuakes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const mapRef = useRef(null)

  const filtered = useMemo(() => quakes.filter((q) => q.mag >= minMag), [quakes, minMag])

  const bounds = useMemo(() => {
    const points = filtered
      .filter((q) => typeof q.lat === "number" && typeof q.lng === "number")
      .map((q) => [q.lat, q.lng])
    if (points.length === 0) return null
    const lats = points.map((p) => p[0])
    const lngs = points.map((p) => p[1])
    const minLat = Math.min(...lats), maxLat = Math.max(...lats)
    const minLng = Math.min(...lngs), maxLng = Math.max(...lngs)
    return [[minLat, minLng], [maxLat, maxLng]]
  }, [filtered])

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true); setError("")
      try {
        const feats = await fetchEarthquakes(period)
        const qs = feats.map(toQuake)
        if (!cancelled) setQuakes(qs)
      } catch (e) {
        if (!cancelled) setError(e?.message || "Failed to fetch data")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [period])

  return (
    <div className="flex h-dvh w-full flex-col">
      <header className="flex items-center justify-between gap-3 border-b border-white/10 p-4">
        <h1 className="text-xl font-bold tracking-tight">Earthquake Visualizer</h1>
        <a
          className="text-sm text-sky-400 underline"
          href="https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php"
          target="_blank" rel="noreferrer"
        >USGS GeoJSON</a>
      </header>

      <Controls
        period={period}
        setPeriod={setPeriod}
        minMag={minMag}
        setMinMag={setMinMag}
        onFit={() => mapRef.current?.fitBounds?.(bounds)}
      />

      {error && <ErrorNotice message={error} />}

      <main className="grid flex-1 grid-cols-1 gap-4 p-4 md:grid-cols-4">
        <section className="md:col-span-3 rounded-2xl border border-white/10 bg-slate-800/40 p-1">
          {loading ? (
            <div className="flex h-full items-center justify-center"><Loading label="Fetching earthquakes…" /></div>
          ) : (
            <MapView quakes={filtered} onMapReady={(map) => { mapRef.current = map }} bounds={bounds} />
          )}
        </section>
        <aside className="rounded-2xl border border-white/10 bg-slate-800/40 p-4">
          <h2 className="mb-2 text-lg font-semibold">Summary</h2>
          <div className="text-sm opacity-90">Showing <strong>{filtered.length}</strong> quakes (min M {minMag.toFixed(1)}) in the past <strong>{period}</strong>.</div>
          <div className="mt-4"><Legend /></div>
          <div className="mt-6 text-xs opacity-70">Tip: Drag to pan, scroll/pinch to zoom. Click a circle for details.</div>
        </aside>
      </main>

      <footer className="border-t border-white/10 p-3 text-center text-xs opacity-70">
        Built with React, Vite, Leaflet, Tailwind. Data © USGS.
      </footer>
    </div>
  )
}
