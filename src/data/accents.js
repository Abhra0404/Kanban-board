// Subtle accent stripes for column headers, derived from sage / muted blue.
export const ACCENTS = [
  { name: 'sage', stripe: 'bg-[#84A98C]', soft: 'bg-[#eef3ef]' },
  { name: 'blue', stripe: 'bg-[#A7C7E7]', soft: 'bg-[#eef4fb]' },
  { name: 'peach', stripe: 'bg-[#E8C4A2]', soft: 'bg-[#faf1e8]' },
  { name: 'lavender', stripe: 'bg-[#C4B5E0]', soft: 'bg-[#f2eef8]' },
  { name: 'rose', stripe: 'bg-[#E8B4B8]', soft: 'bg-[#faecee]' },
  { name: 'sand', stripe: 'bg-[#D6CBB4]', soft: 'bg-[#f5f1e8]' },
]

export function accentFor(index) {
  return ACCENTS[index % ACCENTS.length]
}
