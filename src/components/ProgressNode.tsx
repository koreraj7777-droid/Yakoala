import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Radii, Shadows, GlassEffects } from '@/constants/theme';

type NodeState = 'completed' | 'active' | 'locked';

interface ProgressNodeProps {
  state: NodeState;
  /** Lesson label shown above active nodes */
  label?: string;
  /** Horizontal offset for path wiggle (-1 = left, 0 = center, 1 = right) */
  offset?: -1 | 0 | 1;
}

/**
 * Learning-path node — completed (Cyan check), active (glowing star),
 * or locked (dimmed lock).
 */
export function ProgressNode({ state, label, offset = 0 }: ProgressNodeProps) {
  const isActive = state === 'active';
  const isLocked = state === 'locked';
  const isCompleted = state === 'completed';

  const translateX = offset * 32;

  return (
    <View
      style={[
        styles.container,
        { transform: [{ translateX }] },
        isLocked && styles.locked,
      ]}
    >
      {/* Label tooltip above active node */}
      {isActive && label && (
        <View style={styles.tooltip}>
          <View style={styles.tooltipBody}>
            <Text style={styles.tooltipText}>{label}</Text>
          </View>
          <View style={styles.tooltipArrow} />
        </View>
      )}

      {/* Node circle */}
      <View
        style={[
          styles.node,
          isCompleted && styles.nodeCompleted,
          isActive && styles.nodeActive,
          isLocked && styles.nodeLocked,
        ]}
      >
        {isCompleted && <Text style={styles.iconCompleted}>✓</Text>}
        {isActive && <Text style={styles.iconActive}>★</Text>}
        {isLocked && <Text style={styles.iconLocked}>🔒</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    position: 'relative',
  },
  locked: {
    opacity: 0.5,
  },

  // ── Tooltip ──
  tooltip: {
    alignItems: 'center',
    marginBottom: 8,
  },
  tooltipBody: {
    backgroundColor: 'rgba(49, 146, 252, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(166, 200, 255, 0.40)',
    borderRadius: Radii.xl,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tooltipText: {
    ...Typography.labelLg,
    color: Colors.primary,
    textAlign: 'center',
  },
  tooltipArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: 'rgba(166, 200, 255, 0.40)',
  },

  // ── Node ──
  node: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    ...GlassEffects.panel,
  },
  nodeCompleted: {
    backgroundColor: 'rgba(0, 211, 217, 0.20)',
    borderColor: 'rgba(71, 240, 246, 0.30)',
  },
  nodeActive: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(49, 146, 252, 0.30)',
    borderColor: Colors.primary,
    ...Shadows.glow(Colors.primaryContainer, 30),
  },
  nodeLocked: {
    backgroundColor: Colors.surfaceContainer,
    borderColor: Colors.white5,
  },

  // ── Icons ──
  iconCompleted: {
    fontSize: 28,
    color: Colors.secondary,
  },
  iconActive: {
    fontSize: 32,
    color: Colors.primary,
  },
  iconLocked: {
    fontSize: 20,
    color: Colors.onSurfaceVariant,
  },
});
