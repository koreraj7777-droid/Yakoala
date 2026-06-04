import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Radii, Spacing, GlassEffects } from '@/constants/theme';

type TabIconName = 'home' | 'flag' | 'trophy' | 'person';

const TAB_CONFIG: {
  name: string;
  title: string;
  icon: TabIconName;
  iconOutline: TabIconName;
}[] = [
  { name: 'index', title: 'Home', icon: 'home', iconOutline: 'home-outline' as TabIconName },
  { name: 'goals', title: 'Goals', icon: 'flag', iconOutline: 'flag-outline' as TabIconName },
  { name: 'league', title: 'League', icon: 'trophy', iconOutline: 'trophy-outline' as TabIconName },
  { name: 'profile', title: 'Profile', icon: 'person', iconOutline: 'person-outline' as TabIconName },
];

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Colors.secondary,
        tabBarInactiveTintColor: Colors.outline,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      {TAB_CONFIG.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused, color, size }) => (
              <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                <Ionicons
                  name={focused ? tab.icon : (tab.iconOutline as any)}
                  size={22}
                  color={color}
                />
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: 'rgba(29, 32, 38, 0.40)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.15)',
    paddingTop: 8,
    paddingBottom: 28,
    height: 80,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 0,
  },
  tabLabel: {
    fontFamily: 'NunitoSans_600SemiBold',
    fontSize: 12,
    letterSpacing: 0.05 * 12,
    marginTop: 2,
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: Radii.xl,
  },
  iconWrapActive: {
    backgroundColor: 'rgba(0, 211, 217, 0.30)',
  },
});
