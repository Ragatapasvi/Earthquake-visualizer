import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet"
import { magColor } from "../lib/usgs"

function FitBounds({ bounds }) {
  const map = useMap()
  if (bounds && bounds.length === 2) {
    map.fitBounds(bounds, { padding: [40, 40] })
  }
  return null
}

export default function MapView({ quakes, onMapReady, bounds }) {
  const center = [20, 0] // world-ish
  return (
    <div className="h-full w-full">
      <MapContainer center={center} zoom={2} className="h-full w-full rounded-2xl" whenCreated={onMapReady}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {quakes.map((q) =>
          typeof q.lat === "number" && typeof q.lng === "number" ? (
            <CircleMarker
              key={q.id}
              center={[q.lat, q.lng]}
              radius={Math.max(4, q.mag * 2.5)}
              pathOptions={{ color: magColor(q.mag), fillColor: magColor(q.mag), fillOpacity: 0.7 }}
              stroke
            >
              <Popup>
                <div className="space-y-1">
                  <div className="font-semibold">M {q.mag.toFixed(1)} — {q.place}</div>
                  {q.time && <div className="text-xs opacity-80">{q.time.toLocaleString()}</div>}
                  {typeof q.depth === "number" && <div className="text-xs">Depth: {q.depth} km</div>}
                  <a href={q.url} target="_blank" rel="noreferrer" className="text-sky-500 underline">USGS details</a>
                </div>
              </Popup>
            </CircleMarker>
          ) : null
        )}
        {bounds && <FitBounds bounds={bounds} />}
      </MapContainer>
    </div>
  )
}
