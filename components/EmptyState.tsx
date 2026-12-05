import { COLORS } from '@/constants/Colors'
import { FONTS } from '@/constants/Fonts'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { AnimatedPressable } from './AnimatedPressable'

type Props = {
  icon: React.ComponentProps<typeof MaterialIcons>['name']
  title: string
  subtitle?: string
  action?: { label: string; onPress: () => void }
  // One-line variant for tight spots such as the horizontal Discover carousels.
  compact?: boolean
}

// Shared empty state so every "nothing here yet" screen speaks the same musical language.
export default function EmptyState({ icon, title, subtitle, action, compact }: Props) {
  if (compact) {
    return (
      <View style={styles.compact}>
        <MaterialIcons name={icon} size={18} color={COLORS.gray} />
        <Text style={styles.compactText}>{title}</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <MaterialIcons name={icon} size={36} color={COLORS.lightBlueX2} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {action ? (
        <AnimatedPressable style={styles.action} onPress={action.onPress}>
          <Text style={styles.actionText}>{action.label}</Text>
        </AnimatedPressable>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 40,
    gap: 8,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.darkBlue,
    marginBottom: 8,
  },
  title: {
    color: COLORS.white,
    fontSize: 18,
    fontFamily: FONTS.jetBrainsMono,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.gray,
    fontSize: 14,
    textAlign: 'center',
  },
  action: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: COLORS.lightBlueX2,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  actionText: {
    color: COLORS.lightBlueX2,
    fontSize: 15,
  },
  compact: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  compactText: {
    color: COLORS.gray,
    fontSize: 14,
  },
})
