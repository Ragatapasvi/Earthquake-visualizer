const FEEDS = {
day: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson',
week: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson',
month:'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson'
}


export async function fetchEarthquakes(period = 'day') {
const url = FEEDS[period] ?? FEEDS.day
const res = await fetch(url, { headers: { 'accept': 'application/geo+json' } })
if (!res.ok) throw new Error(`USGS request failed: ${res.status}`)
const data = await res.json()
return Array.isArray(data.features) ? data.features : []
}


export function toQuake(feature) {
const { properties = {}, geometry = {} } = feature || {}
const [lng, lat, depth] = geometry.coordinates || []
return {
id: feature.id,
mag: Number(properties.mag ?? 0),
place: properties.place || 'Unknown location',
time: properties.time ? new Date(properties.time) : null,
url: properties.url || '#',
lat, lng, depth
}
}


export function magColor(m) {
if (m >= 7) return '#6b21a8' // purple
if (m >= 6) return '#1d4ed8' // blue
if (m >= 5) return '#0ea5e9' // sky
if (m >= 4) return '#10b981' // emerald
if (m >= 3) return '#f59e0b' // amber
if (m >= 2) return '#ef4444' // red
return '#22c55e' // green
}