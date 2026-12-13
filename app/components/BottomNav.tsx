/**
 * BottomNav — 3-tab bar (gallery, camera, settings).
 * Spec: replica/design/components.md (BottomNav)
 * Tokens only.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Tab = { id: 'gallery' | 'camera' | 'settings'; label: string };

type Props = {
  active: Tab['id'];
  onChange: (id: Tab['id']) => void;
};

const TABS: Tab[] = [
  { id: 'gallery', label: 'Gallery' },
  { id: 'camera', label: 'Camera' },
  { id: 'settings', label: 'Settings' },
];

export const BottomNav = ({ active, onChange }: Props) => {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => (
        <TouchableOpacity
          key={tab.id}
          accessible
          accessibilityRole="button"
          accessibilityState={{ selected: active === tab.id }}
          accessibilityLabel={tab.label}
          onPress={() => onChange(tab.id)}
          style={[styles.tab, active === tab.id && styles.active]}
        >
          <Text style={[styles.label, active === tab.id && styles.activeLabel]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#141414',
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
    paddingVertical: 10,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 8 },
  active: {},
  label: { color: '#a8a8a8', fontSize: 13, fontWeight: '600' },
  activeLabel: { color: '#1d4ed8' },
});
