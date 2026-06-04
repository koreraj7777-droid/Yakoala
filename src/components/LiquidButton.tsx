import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  type ViewStyle,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Colors, Typography, Radii, Shadows, Animation } from '@/constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface LiquidButtonProps {
  title: string;
  onPress?: () => void;
  /** Full-width button */
  fullWidth?: boolean;
  /** Pill-shaped button */
  pill?: boolean;
  /** Secondary (outline) variant */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** Optional left icon */
  icon?: React.ReactNode;
  /** Optional right icon */
  iconRight?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
}

/**
 * Primary CTA button with Liquid Glass gradient, specular glare, and
 * spring-animated press/hover scale.
 */
export function LiquidButton({
  title,
  onPress,
  fullWidth = true,
  pill = false,
  variant = 'primary',
  icon,
  iconRight,
  style,
  textStyle,
  disabled = false,
}: LiquidButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(Animation.pressScale, Animation.spring);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, Animation.spring);
  };

  const isPrimary = variant === 'primary';
  const isGhost = variant === 'ghost';

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        animatedStyle,
        styles.base,
        isPrimary && styles.primary,
        variant === 'secondary' && styles.secondary,
        isGhost && styles.ghost,
        fullWidth && styles.fullWidth,
        pill && styles.pill,
        disabled && styles.disabled,
        style,
      ]}
    >
      {/* Specular glare overlay */}
      {isPrimary && (
        <Animated.View style={styles.glareOverlay} pointerEvents="none" />
      )}

      {icon}
      <Text
        style={[
          styles.text,
          isPrimary && styles.textPrimary,
          variant === 'secondary' && styles.textSecondary,
          isGhost && styles.textGhost,
          textStyle,
        ]}
      >
        {title}
      </Text>
      {iconRight}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: Radii.xl,
    position: 'relative',
    overflow: 'hidden',
  },
  primary: {
    backgroundColor: Colors.brandBlue,
    ...Shadows.glow(Colors.brandBlue, 20),
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  fullWidth: {
    width: '100%',
  },
  pill: {
    borderRadius: Radii.full,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    ...Typography.labelLg,
    color: Colors.white,
    textAlign: 'center',
  },
  textPrimary: {
    color: Colors.white,
  },
  textSecondary: {
    color: Colors.primary,
  },
  textGhost: {
    color: Colors.white80,
  },
  glareOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    borderBottomLeftRadius: 100,
    borderBottomRightRadius: 100,
  },
  fullWidthStyle: {
    width: '100%',
  },
});
