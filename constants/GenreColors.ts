import { COLORS } from './Colors'

// One accent per seeded genre (Musync.Persistance GenreConfiguration, ids 1-10), picked to
// read on the dark palette. Keyed by id, not name, so a renamed genre keeps its color.
const GENRE_COLORS: Record<number, string> = {
  1: '#e63946', // Rock
  2: '#ff6fb5', // Pop
  3: '#f4a261', // Jazz
  4: '#d4b85a', // Classical
  5: '#9b5de5', // Hip Hop
  6: '#2ec27e', // Reggae
  7: '#00d1ff', // Electronic
  8: '#c08552', // Folk
  9: '#8d99ae', // Metal
  10: '#3a86ff', // Blues
}

export function genreColor(genreId: number): string {
  return GENRE_COLORS[genreId] ?? COLORS.gray
}

// 8-digit hex: the same accent at ~20% opacity, for chip backgrounds.
export function genreTint(genreId: number): string {
  return `${genreColor(genreId)}33`
}
