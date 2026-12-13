/**
 * Slider — grain / halation / light leak controls.
 * Spec: replica/design/components.md (Slider)
 * Tokens only.
 *
 * PanResponder reads the touch's locationX so a tap jumps and a drag tracks
 * the thumb; width comes from onLayout instead of a hard-coded 260.
 */

import React, { useRef, useState } from 'react';
import { View, Text, PanResponder, StyleSheet } from 'react-native';

type Props = {
  label: string;
  value: number; // 0 to 1
  onChange: (value: number) => void;
  min?: number;
  max?: number;
};

export const Slider = ({ label, value, onChange, min = 0, max = 1 }: Props) => {
  const [width, setWidth] = useState(0);
  const widthRef = useRef(0);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (e) => apply(e.nativeEvent.locationX),
      onPanResponderMove: (e) => apply(e.nativeEvent.locationX),
    }),
  ).current;

  function apply(x: number) {
    const w = widthRef.current;
    if (w <= 0) return;
    const ratio = Math.min(1, Math.max(0, x / w));
    const next = min + ratio * (max - min);
    onChangeRef.current(Math.round(next * 100) / 100);
  }

  const ratio = (value - min) / (max - min);
  const displayValue = Math.round(ratio * 100);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{displayValue}%</Text>
      </View>
      <View
        {...pan.panHandlers}
        onLayout={(e) => {
          widthRef.current = e.nativeEvent.layout.width;
          setWidth(e.nativeEvent.layout.width);
        }}
        style={styles.trackContainer}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={label}
        accessibilityValue={{ now: displayValue, min: 0, max: 100 }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => {
          const step = 0.05;
          if (e.nativeEvent.actionName === 'increment') onChangeRef.current(Math.min(max, value + step));
          if (e.nativeEvent.actionName === 'decrement') onChangeRef.current(Math.max(min, value - step));
        }}
      >
        <View style={styles.track} />
        <View style={[styles.filled, { width: `${ratio * 100}%` }]} />
        <View style={[styles.thumb, { left: Math.max(0, ratio * width - 10) }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginVertical: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  label: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  value: { color: '#a8a8a8', fontSize: 14 },
  trackContainer: { height: 44, justifyContent: 'center' },
  track: { height: 4, backgroundColor: '#2a2a2a', borderRadius: 2 },
  filled: { height: 4, backgroundColor: '#1d4ed8', borderRadius: 2, position: 'absolute', left: 0 },
  thumb: {
    width: 20,
    height: 20,
    backgroundColor: '#1d4ed8',
    borderRadius: 10,
    position: 'absolute',
  },
});
