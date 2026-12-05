import { COLORS } from '@/constants/Colors'
import { genreColor, genreTint } from '@/constants/GenreColors'
import { Genre } from '@/types/Band.type'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

type Props = {
  genres: Genre[]
  // When set, genres in this list render filled and the rest dimmed - used by the
  // For You feed to show which of the viewer's favorite genres a post matched.
  highlightIds?: number[]
}

export default function GenreBadges({ genres, highlightIds }: Props) {
  if (!genres || genres.length === 0) return null

  return (
    <View style={styles.row}>
      {genres.map((genre) => {
        const color = genreColor(genre.id)
        const highlighted = highlightIds?.includes(genre.id)
        const dimmed = highlightIds !== undefined && !highlighted
        return (
          <View
            key={genre.id}
            style={[
              styles.badge,
              { borderColor: color, backgroundColor: highlighted ? color : genreTint(genre.id) },
              dimmed && styles.dimmed,
            ]}
          >
            <Text style={[styles.badgeText, highlighted && styles.badgeTextHighlighted]}>{genre.name}</Text>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  badge: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  dimmed: {
    opacity: 0.55,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 13,
  },
  badgeTextHighlighted: {
    color: COLORS.black,
    fontWeight: '600',
  },
})
