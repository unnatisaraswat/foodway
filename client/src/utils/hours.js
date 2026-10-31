export function isCurrentlyOpen(hours) {
  if (!hours?.open || !hours?.close) return null
  const now = new Date()
  const mins = now.getHours()*60 + now.getMinutes()
  const toMin = s => { const [h,m] = s.split(':').map(Number); return h*60+m }
  const open = toMin(hours.open), close = toMin(hours.close)
  return open <= close ? mins >= open && mins <= close : mins >= open || mins <= close
}
