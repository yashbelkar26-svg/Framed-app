/**
 * EmptyState — first-time or error empty screens.
 * Spec: replica/design/components.md (EmptyState)
 * Tokens only.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = {
  type: 'no-photos' | 'error';
  onRetry?: () => void;
};

export const EmptyState = ({ type, onRetry }: Props) => {
  const isError = type === 'error';
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {isError ? "Couldn't load photos" : 'No photos yet'}
      </Text>
      <Text style={styles.body}>
        {isError
          ? 'Try again or check storage permission.'
          : 'Take your first photo — scan, capture, develop.'}
      </Text>
      {onRetry && (
        <TouchableOpacity onPress={onRetry} style={styles.retry}>
          <Text style={styles.retryText}>Try again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    backgroundColor: '#141414',
  },
  heading: { color: '#ffffff', fontSize: 20, fontWeight: '600', marginBottom: 8 },
  body: { color: '#a8a8a8', fontSize: 14, textAlign: 'center', marginBottom: 20 },
  retry: { backgroundColor: '#1d4ed8', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999 },
  retryText: { color: '#ffffff', fontWeight: '600', fontSize: 14 },
});
