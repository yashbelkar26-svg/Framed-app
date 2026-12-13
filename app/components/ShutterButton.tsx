/**
 * ShutterButton — camera shutter, thumb-reachable, bottom-anchored.
 * Spec: replica/design/components.md (ShutterButton)
 * Tokens only. StyleSheet (NativeWind was dropped from the build).
 */

import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, View } from 'react-native';

type Props = {
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'lg';
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  label?: string;
};

export const ShutterButton = ({
  variant = 'primary',
  size = 'md',
  onPress,
  disabled = false,
  loading = false,
  label = 'Capture photo',
}: Props) => {
  const dim = size === 'lg' ? 80 : 64;
  return (
    <TouchableOpacity
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, busy: loading }}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.base,
        { width: dim, height: dim, borderRadius: dim / 2 },
        variant === 'primary'
          ? { backgroundColor: disabled ? '#8e8e8e' : '#1d4ed8' }
          : { backgroundColor: 'transparent', borderWidth: 2, borderColor: '#ffffff' },
        (disabled || loading) && styles.dimmed,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="large" color="#ffffff" />
      ) : (
        <View style={styles.inner}>
          <Text style={styles.label} numberOfLines={2}>
            {label}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  dimmed: { opacity: 0.7 },
  inner: { paddingHorizontal: 6 },
  label: { color: '#ffffff', fontWeight: '700', fontSize: 13, textAlign: 'center' },
});
