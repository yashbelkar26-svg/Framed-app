/**
 * BeforeAfterToggle — switch between original and developed photo.
 * Spec: replica/design/components.md (BeforeAfterToggle)
 * Tokens only.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = {
  state: 'before' | 'after';
  onToggle: (state: 'before' | 'after') => void;
};

export const BeforeAfterToggle = ({ state, onToggle }: Props) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        accessible
        accessibilityRole="switch"
        accessibilityState={{ checked: state === 'before' }}
        accessibilityLabel="Before"
        onPress={() => onToggle('before')}
        style={[styles.btn, state === 'before' && styles.active]}
      >
        <Text style={[styles.label, state === 'before' && styles.activeLabel]}>Before</Text>
      </TouchableOpacity>
      <TouchableOpacity
        accessible
        accessibilityRole="switch"
        accessibilityState={{ checked: state === 'after' }}
        accessibilityLabel="After"
        onPress={() => onToggle('after')}
        style={[styles.btn, state === 'after' && styles.active]}
      >
        <Text style={[styles.label, state === 'after' && styles.activeLabel]}>After</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', backgroundColor: '#2a2a2a', borderRadius: 999, padding: 4, marginVertical: 14 },
  btn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 999 },
  active: { backgroundColor: '#1d4ed8' },
  label: { color: '#a8a8a8', fontSize: 13, fontWeight: '600' },
  activeLabel: { color: '#ffffff' },
});
