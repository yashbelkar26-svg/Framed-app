/**
 * S03 — Frame guidance overlay (AI composition finder).
 * Spec: replica/recon.md (S03)
 * States: scanning, locked, none-found.
 */

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FrameOverlay } from '../components/FrameOverlay';

export const S03FrameGuidance = ({ onLockFrame }: { onLockFrame: () => void }) => {
  const [state, setState] = useState<'scanning' | 'locked' | 'none'>('scanning');
  const [guidance, setGuidance] = useState<'move-left' | 'move-right' | 'move-up' | 'move-down' | 'hold' | null>('move-left');

  useEffect(() => {
    const t = setTimeout(() => {
      setGuidance('hold');
      setState('locked');
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.viewfinder}>
        <FrameOverlay state={state} guidance={guidance} />
        <TouchableOpacity
          onPress={onLockFrame}
          style={[styles.lockBtn, state === 'locked' && styles.lockBtnActive]}
          disabled={state !== 'locked'}
        >
          <Text style={styles.lockText}>Lock frame</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.hint}>
        <Text style={styles.hintText}>
          {state === 'locked'
            ? 'Frame locked — tap to capture'
            : state === 'none'
            ? 'No frame found — move the camera'
            : 'Scanning for composition…'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  viewfinder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  lockBtn: {
    position: 'absolute',
    bottom: 120,
    backgroundColor: '#4a4a4a',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
  },
  lockBtnActive: { backgroundColor: '#1d4ed8' },
  lockText: { color: '#ffffff', fontWeight: '700', fontSize: 16 },
  hint: { position: 'absolute', bottom: 48, left: 0, right: 0, alignItems: 'center' },
  hintText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
});
