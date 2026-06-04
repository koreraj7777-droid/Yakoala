import React from 'react';
import { View, StyleSheet, type ViewStyle, type StyleProp } from 'react-native';
import { Colors, GlassEffects, Radii } from '@/constants/theme';

type GlassVariant = 'panel' | 'elevated' | 'nav';

interface GlassPanelProps {
  children: React.ReactNode;
  variant?: GlassVariant;
  style?: StyleProp<ViewStyle>;
  /** Override border radius */
  radius?: number;
  /** Show the inner specular stroke */
  innerStroke?: boolean;
}

/**
 * Liquid Glass container — translucent panel with border + inner stroke.
 *
 * On web, `backdropFilter` is applied via inline style.
 * On native, the translucent background approximates the glass effect
 * (true blur requires `expo-blur` or `expo-glass-effect`).
 */
export function GlassPanel({
  children,
  variant = 'panel',
  style,
  radius = Radii.xl,
  innerStroke = true,
}: GlassPanelProps) {
  const glass = GlassEffects[variant];

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: glass.backgroundColor,
          borderWidth: glass.borderWidth,
          borderColor: glass.borderColor,
          borderRadius: radius,
        },
        innerStroke && styles.innerStroke,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
  innerStroke: {
    // Simulated via a top border highlight
    borderTopColor: Colors.white15,
    borderTopWidth: 0.5,
  },
});
