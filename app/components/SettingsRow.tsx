/**
 * SettingsRow — settings list item (toggle/select/plain).
 * Spec: replica/design/components.md (SettingsRow)
 * Tokens only.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';

type Props = {
  title: string;
  subtitle?: string;
  type?: 'toggle' | 'plain';
  value?: boolean;
  onToggle?: (value: boolean) => void;
  onPress?: () => void;
};

export const SettingsRow = ({
  title,
  subtitle,
  type = 'plain',
  value = false,
  onToggle,
  onPress,
}: Props) => {
  return (
    <TouchableOpacity
      accessible
      accessibilityRole={type === 'toggle' ? 'switch' : 'button'}
      accessibilityLabel={title}
      accessibilityState={{ checked: type === 'toggle' ? value : undefined }}
      onPress={onPress ?? (() => onToggle?.(!value))}
      style={styles.row}
    >
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {type === 'toggle' && (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: '#8e8e8e', true: '#1d4ed8' }}
          thumbColor={value ? '#ffffff' : '#a8a8a8'}
          accessibilityLabel={title}
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#141414',
    borderBottomWidth: 1,
    borderColor: '#2a2a2a',
  },
  textContainer: { flex: 1, marginRight: 12 },
  title: { color: '#ffffff', fontSize: 16, fontWeight: '500' },
  subtitle: { color: '#a8a8a8', fontSize: 13, marginTop: 2 },
});
