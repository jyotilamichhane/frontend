// Deterministic color assignment per category/tag name, for that colorful
// magazine-style pill look (inspired by rijsat.com's category tags).
const PALETTE = [
  { bg: '#eef2ff', text: '#4338ca' }, // indigo
  { bg: '#fef2f2', text: '#b91c1c' }, // red
  { bg: '#f0fdf4', text: '#15803d' }, // green
  { bg: '#fff7ed', text: '#c2410c' }, // orange
  { bg: '#eff6ff', text: '#1d4ed8' }, // blue
  { bg: '#fdf4ff', text: '#a21caf' }, // fuchsia
  { bg: '#f0fdfa', text: '#0f766e' }, // teal
  { bg: '#fefce8', text: '#a16207' }, // amber
]

export function getCategoryColor(name) {
  if (!name) return PALETTE[0]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return PALETTE[Math.abs(hash) % PALETTE.length]
}
