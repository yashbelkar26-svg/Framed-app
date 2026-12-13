/**
 * LookSelector — film look chips (horizontal scroll).
 * Spec: replica/design/components.md (LookSelector)
 * Tokens only.
 */

import React from 'react';
import { FlatList, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import type { Look } from '../data/photoService';

type Props = {
  looks: Look[];
  selected: string | null;
  onSelect: (lookId: string | null) => void;
};

export const LookSelector = ({ looks, selected, onSelect }: Props) => {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={looks}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => {
        const isSelected = selected === item.id;
        return (
          <TouchableOpacity
            accessible
            accessibilityRole="button"
            accessibilityLabel={item.name}
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(item.id)}
            style={[
              styles.chip,
              isSelected ? styles.selected : styles.unselected,
            ]}
          >
            <Text style={[styles.label, isSelected ? styles.selectedLabel : styles.unselectedLabel]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  list: { paddingHorizontal: 16, gap: 10 },
  chip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 999 },
  selected: { backgroundColor: '#1d4ed8', borderWidth: 2, borderColor: '#ffffff' },
  unselected: { backgroundColor: '#141414', borderWidth: 1, borderColor: '#8e8e8e' },
  label: { color: '#ffffff', fontWeight: '600', fontSize: 13 },
  selectedLabel: { color: '#ffffff' },
  unselectedLabel: { color: '#a8a8a8' },
});
