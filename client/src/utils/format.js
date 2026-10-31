export const formatPriceRange = r => ({budget:'₹',moderate:'₹₹',premium:'₹₹₹'}[r] ?? 'Price unavailable')
export const formatRating = (r,c) => r ? `${r.toFixed(1)} (${c ?? 0} reviews)` : 'No ratings yet'
