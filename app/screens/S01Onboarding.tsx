/**
 * S01 — Splash / onboarding. Intro + the two permissions the loop needs.
 * Spec: replica/recon.md (S01)
 * States: empty, permission denied, granted.
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useCameraPermissions } from 'expo-camera';

const SLIDES = [
  {
    title: 'Point at anything',
    body: 'The viewfinder stays out of the way. Tap ✦ Scan and it marks the shot hiding in the scene.',
  },
  {
    title: 'Develop it like film',
    body: 'Looks, grain, halation, light leaks — all chosen after the shot, never baked in.',
  },
  {
    title: 'Keep a contact sheet',
    body: 'Every frame lands in a contact sheet on this phone. Nothing is uploaded.',
  },
];

export const S01Onboarding = ({ onContinue }: { onContinue: () => void }) => {
  const [index, setIndex] = useState(0);
  const [, requestCamera] = useCameraPermissions();
  const slide = SLIDES[index];
  const last = index === SLIDES.length - 1;

  return (
    <View style={styles.container}>
      <View style={styles.art}>
        <Text style={styles.mark}>✦</Text>
      </View>

      <View style={styles.copy}>
        <Text style={styles.kicker}>FRAMED — DEV BUILD</Text>
        <Text style={styles.heading}>{slide.title}</Text>
        <Text style={styles.body}>{slide.body}</Text>
      </View>

      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>

      <TouchableOpacity
        accessible
        accessibilityRole="button"
        onPress={async () => {
          if (!last) {
            setIndex(index + 1);
            return;
          }
          await requestCamera();
          onContinue();
        }}
        style={styles.continueBtn}
      >
        <Text style={styles.continueText}>{last ? 'Allow camera & start' : 'Next'}</Text>
      </TouchableOpacity>

      {!last && (
        <TouchableOpacity onPress={onContinue} style={styles.skipBtn}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000', paddingHorizontal: 28, paddingBottom: 40 },
  art: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  mark: { color: '#1d4ed8', fontSize: 72 },
  copy: { gap: 10 },
  kicker: { color: '#a8a8a8', fontSize: 11, fontWeight: '700', letterSpacing: 1.5 },
  heading: { color: '#ffffff', fontSize: 34, fontWeight: '700', letterSpacing: -0.8 },
  body: { color: '#a8a8a8', fontSize: 15, lineHeight: 22 },
  dots: { flexDirection: 'row', gap: 6, marginTop: 28 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#2a2a2a' },
  dotActive: { backgroundColor: '#1d4ed8', width: 18 },
  continueBtn: {
    marginTop: 24,
    backgroundColor: '#1d4ed8',
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: 'center',
  },
  continueText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  skipBtn: { alignItems: 'center', paddingTop: 14 },
  skipText: { color: '#8e8e8e', fontSize: 14, fontWeight: '600' },
});
