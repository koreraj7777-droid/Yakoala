import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Image } from 'expo-image';
import { Shadows, Colors } from '@/constants/theme';

interface YokoMascotProps {
  /** Size of the mascot container */
  size?: number;
  /** Enable idle bounce animation */
  animate?: boolean;
  /** Mascot image URI (defaults to bundled asset or Stitch URL) */
  source?: string;
}

const MASCOT_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDEakty9ii2tAlQLZFiKXDL0GWi_hLz0wvDpeYU5CGAUIW1RbCC1Z2BNPUvyJM_nxDCR4tMjnHKyPW89wZiQPDJN37CZ1ILg0TZMxQYQfm9iZzpRPESB40NYh4rd7V4RaGqONWnyOvu9cE3kaEm8F5ope2wEWb1QuXgnYpzubNqLy02NNqoNmgRvaLA4rW3KbmQggUGlJF9FSZhm156hVh9yR2GLLVkj9MGyTt-mceMhrT-6fCY5R-hjudV41JnQk7jMafdKJmLPYQ';

/**
 * Animated Yokoala mascot with gentle idle bounce.
 */
export function YokoMascot({
  size = 256,
  animate = true,
  source = MASCOT_URL,
}: YokoMascotProps) {
  const translateY = useSharedValue(0);

  React.useEffect(() => {
    if (!animate) return;

    translateY.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
      ),
      -1, // infinite
      true,
    );
  }, [animate, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[
        styles.container,
        { width: size, height: size },
        animatedStyle,
        Shadows.glow(Colors.brandBlue, 30),
      ]}
    >
      <Image
        source={{ uri: source }}
        style={[styles.image, { width: size, height: size }]}
        contentFit="contain"
        transition={300}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
  },
  image: {
    // Image fills the container
  },
});
