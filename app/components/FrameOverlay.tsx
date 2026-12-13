/**
 * FrameOverlay — AI composition guide over the camera preview.
 * Spec: replica/design/components.md (FrameOverlay)
 * Tokens only.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  state: 'scanning' | 'locked' | 'none';
  guidance?: 'move-left' | 'move-right' | 'move-up' | 'move-down' | 'hold' | null;
};

export const FrameOverlay = ({ state, guidance }: Props) => {
  const borderStyle =
    state === 'locked'
      ? { borderColor: '#1d4ed8', borderWidth: 3, borderStyle: 'solid' as const }
      : state === 'scanning'
      ? { borderColor: '#8e8e8e', borderWidth: 2, borderStyle: 'dashed' as const }
      : { borderColor: '#a8a8a8', borderWidth: 1, borderStyle: 'dotted' as const };

  let hint = '';
  if (state === 'none') hint = 'No frame found — move the camera';
  else if (guidance === 'move-left') hint = 'Move left';
  else if (guidance === 'move-right') hint = 'Move right';
  else if (guidance === 'move-up') hint = 'Move up';
  else if (guidance === 'move-down') hint = 'Move down';
  else if (state === 'locked') hint = 'Frame found — hold steady';
  else hint = 'Scanning…';

  return (
    <View style={[styles.overlay, borderStyle]}>
      {state === 'scanning' && (
        <View style={styles.scanner} />
      )}
      <Text style={styles.hint}>{hint}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: '18%',
    bottom: '26%',
    left: '10%',
    right: '10%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  scanner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1d4ed8',
    marginBottom: 12,
  },
  hint: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
});
