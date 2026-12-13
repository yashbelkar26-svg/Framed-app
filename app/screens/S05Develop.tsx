/**
 * S05 — Develop / edit. Apply film look, grain, halation, light leaks.
 * Spec: replica/recon.md (S05)
 * States: filled, processing, error.
 *
 * The preview is an approximation: the tones are layered over the frame and
 * saved with the photo's metadata. Baking pixels needs a native shader pass —
 * the hook is `onSave`, the metadata is already the source of truth.
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { LookSelector } from '../components/LookSelector';
import { Slider } from '../components/Slider';
import { BeforeAfterToggle } from '../components/BeforeAfterToggle';
import { ShutterButton } from '../components/ShutterButton';
import type { Look } from '../data/photoService';

const LOOK_TINTS: Record<string, { color: string; opacity: number }> = {
  'look-warm': { color: '#f59e0b', opacity: 0.16 },
  'look-cool': { color: '#3b82f6', opacity: 0.16 },
  'look-mono': { color: '#ffffff', opacity: 0.05 },
  'look-vivid': { color: '#ec4899', opacity: 0.1 },
};

export const S05Develop = ({
  photoUri,
  looks,
  initial,
  onSave,
  onCancel,
}: {
  photoUri: string;
  looks: Look[];
  initial?: { look: string | null; grain: number; halation: number; lightLeak: number };
  onSave: (edits: { look: string | null; grain: number; halation: number; lightLeak: number }) => void;
  onCancel: () => void;
}) => {
  const [look, setLook] = useState<string | null>(initial?.look ?? looks[0]?.id ?? null);
  const [grain, setGrain] = useState(initial?.grain ?? 0);
  const [halation, setHalation] = useState(initial?.halation ?? 0);
  const [lightLeak, setLightLeak] = useState(initial?.lightLeak ?? 0);
  const [beforeAfter, setBeforeAfter] = useState<'before' | 'after'>('after');
  const [processing, setProcessing] = useState(false);

  const tint = look ? LOOK_TINTS[look] : undefined;
  const show = beforeAfter === 'after';

  return (
    <View style={styles.container}>
      <View style={styles.preview}>
        <View style={styles.frame}>
          <Image source={{ uri: photoUri }} style={styles.image} />

          {show && tint && (
            <View
              pointerEvents="none"
              style={[
                StyleSheet.absoluteFill,
                { backgroundColor: tint.color, opacity: tint.opacity + grain * 0.12 },
              ]}
            />
          )}

          {show && halation > 0 && (
            <View
              pointerEvents="none"
              style={[styles.halation, { opacity: halation * 0.55 }]}
            />
          )}

          {show && lightLeak > 0 && (
            <View
              pointerEvents="none"
              style={[styles.leak, { opacity: lightLeak * 0.7 }]}
            />
          )}

          {show && grain > 0 && (
            <View pointerEvents="none" style={[styles.grain, { opacity: grain * 0.25 }]} />
          )}
        </View>

        <View style={styles.previewFooter}>
          <Text style={styles.previewLabel}>
            {looks.find((l) => l.id === look)?.name ?? 'Original'}
          </Text>
          <BeforeAfterToggle state={beforeAfter} onToggle={setBeforeAfter} />
        </View>
      </View>

      <View style={styles.controls}>
        <Text style={styles.sectionTitle}>LOOK</Text>
        <LookSelector looks={looks} selected={look} onSelect={setLook} />
        <Slider label="Grain" value={grain} onChange={setGrain} />
        <Slider label="Halation" value={halation} onChange={setHalation} />
        <Slider label="Light leak" value={lightLeak} onChange={setLightLeak} />

        <View style={styles.actionRow}>
          <TouchableOpacity onPress={onCancel} style={styles.cancelBtn}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <ShutterButton
            variant="primary"
            size="md"
            onPress={() => {
              setProcessing(true);
              setTimeout(() => {
                setProcessing(false);
                onSave({ look, grain, halation, lightLeak });
              }, 700);
            }}
            label="Save look"
            loading={processing}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  preview: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  frame: {
    width: '100%',
    flex: 1,
    maxHeight: '78%',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#141414',
  },
  image: { width: '100%', height: '100%', resizeMode: 'contain' },
  halation: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 18,
    borderColor: 'rgba(255,140,80,0.35)',
    borderRadius: 10,
  },
  leak: {
    position: 'absolute',
    top: -40,
    left: -60,
    width: '55%',
    height: '160%',
    backgroundColor: 'rgba(255,196,120,0.35)',
    transform: [{ rotate: '18deg' }],
  },
  grain: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ffffff',
    opacity: 0.05,
  },
  previewFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingTop: 12,
  },
  previewLabel: { color: '#ffffff', fontSize: 14, fontWeight: '700' },
  controls: { padding: 16, backgroundColor: '#141414', gap: 14 },
  sectionTitle: { color: '#a8a8a8', fontSize: 11, fontWeight: '700', letterSpacing: 1.5 },
  actionRow: { flexDirection: 'row', gap: 12, alignItems: 'center', marginTop: 4 },
  cancelBtn: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingVertical: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
  },
  cancelText: { color: '#a8a8a8', fontWeight: '600' },
});
