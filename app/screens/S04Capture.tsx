/**
 * S04 — Capture / result preview. Review captured photo before saving.
 * Spec: replica/recon.md (S04)
 * States: filled, error, empty.
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { ShutterButton } from '../components/ShutterButton';

export const S04Capture = ({
  photoUri,
  onRetake,
  onDevelop,
}: {
  photoUri: string;
  onRetake: () => void;
  onDevelop: (uri: string) => void;
}) => {
  const [error, setError] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <View style={styles.preview}>
        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity onPress={onRetake} style={styles.retryBtn}>
              <Text style={styles.retryText}>Retake</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <Image source={{ uri: photoUri }} style={styles.image} alt="Captured photo preview" />
        )}
      </View>
      <View style={styles.controls}>
        <TouchableOpacity onPress={onRetake} style={styles.secondaryBtn}>
          <Text style={styles.secondaryText}>Retake</Text>
        </TouchableOpacity>
        <ShutterButton
          variant="primary"
          size="lg"
          onPress={() => onDevelop(photoUri)}
          label="Develop"
          disabled={!!error}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  preview: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  image: { maxWidth: '100%', maxHeight: '70%' },
  errorContainer: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  errorText: { color: '#ef4444', fontSize: 16, fontWeight: '600', marginBottom: 16 },
  retryBtn: {
    backgroundColor: '#141414',
    borderWidth: 1,
    borderColor: '#8e8e8e',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  retryText: { color: '#ffffff', fontWeight: '600' },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: 'rgba(0,0,0,0.3)',
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
  },
  secondaryBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  secondaryText: { color: '#ffffff', fontWeight: '600', fontSize: 15 },
});
