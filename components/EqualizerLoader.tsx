import { COLORS } from '@/constants/Colors'
import React, { useEffect } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated'

type Props = {
  size?: 'small' | 'large'
  color?: string
}

const BARS = 4
const SIZES = {
  small: { height: 18, width: 3, gap: 3 },
  large: { height: 36, width: 6, gap: 5 },
}

// Musical stand-in for ActivityIndicator: four equalizer bars bouncing out of phase.
export default function EqualizerLoader({ size = 'small', color = COLORS.lightBlueX2 }: Props) {
  const { height, width, gap } = SIZES[size]
  return (
    <View style={[styles.row, { height, gap }]} accessibilityRole="progressbar" accessibilityLabel="Loading">
      {Array.from({ length: BARS }, (_, index) => (
        <Bar key={index} index={index} height={height} width={width} color={color} />
      ))}
    </View>
  )
}

function Bar({ index, height, width, color }: { index: number; height: number; width: number; color: string }) {
  const scale = useSharedValue(0.3)

  useEffect(() => {
    const duration = 320 + index * 60
    scale.value = withDelay(
      index * 110,
      withRepeat(
        withSequence(
          withTiming(1, { duration, easing: Easing.inOut(Easing.quad) }),
          withTiming(0.3, { duration, easing: Easing.inOut(Easing.quad) })
        ),
        -1
      )
    )
    return () => cancelAnimation(scale)
  }, [index, scale])

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scaleY: scale.value }] }))

  return <Animated.View style={[{ height, width, borderRadius: width / 2, backgroundColor: color }, animatedStyle]} />
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
})
