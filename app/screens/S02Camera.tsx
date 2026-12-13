/**
 * S02 — Camera viewfinder (Scan mode). Core loop entry.
 * Spec: replica/recon.md (S02)
 * States: loading, permission denied, filled (camera ready), error.
 *
 * Scan is a heuristic guide, not a trained model: it suggests a movement so
 * the frame lands on the thirds. Swap `nextGuidance` for an on-device model
 * later — the screen contract stays the same.
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FrameOverlay } from '../components/FrameOverlay';
import { ShutterButton } from '../components/ShutterButton';

type Guidance = 'move-left' | 'move-right' | 'move-up' | 'move-down' | 'hold' | null;

const STEPS: Guidance[] = ['move-left', 'hold', 'move-up', 'move-right', 'hold'];

export const S02Camera = ({
  gridLines,
  onCapture,
  onOpenGallery,
}: {
  gridLines: boolean;
  onCapture: (uri: string, width: number, height: number) => void;
  onOpenGallery: () => void;
}) => {
  const cameraRef = useRef<CameraView>(null);
  const insets = useSafeAreaInsets();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<'back' | 'front'>('back');
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const [scanning, setScanning] = useState(true);
  const [guidance, setGuidance] = useState<Guidance>(null);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!scanning) {
      setGuidance(null);
      return;
    }
    setGuidance(STEPS[0]);
    const timer = setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % STEPS.length;
        setGuidance(STEPS[next]);
        return next;
      });
    }, 2200);
    return () => clearInterval(timer);
  }, [scanning]);

  const handleCapture = async () => {
    if (!cameraRef.current || busy) return;
    setBusy(true);
    setError(null);
    try {
      const shot = await cameraRef.current.takePictureAsync({ quality: 0.9 });
      if (!shot?.uri) throw new Error('No photo returned');
      onCapture(shot.uri, shot.width ?? 0, shot.height ?? 0);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Capture failed');
    } finally {
      setBusy(false);
    }
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Opening camera…</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.heading}>Camera permission needed</Text>
        <Text style={styles.muted}>
          The viewfinder and Scan both need the camera. Nothing is uploaded.
        </Text>
        <TouchableOpacity onPress={requestPermission} style={styles.primaryBtn}>
          <Text style={styles.primaryText}>Allow camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} flash={flash} />

      {gridLines && (
        <View pointerEvents="none" style={styles.grid}>
          <View style={[styles.gridLine, styles.v1]} />
          <View style={[styles.gridLine, styles.v2]} />
          <View style={[styles.gridLine, styles.h1]} />
          <View style={[styles.gridLine, styles.h2]} />
        </View>
      )}

      <FrameOverlay state={scanning ? 'scanning' : 'locked'} guidance={guidance} />

      <View style={[styles.topBar, { top: insets.top + 8 }]}>
        <TouchableOpacity onPress={onOpenGallery} style={styles.pill}>
          <Text style={styles.pillText}>Gallery</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setFlash((f) => (f === 'off' ? 'on' : 'off'))}
          style={[styles.pill, flash === 'on' && styles.pillActive]}
        >
          <Text style={styles.pillText}>{flash === 'on' ? 'Flash on' : 'Flash off'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setFacing((f) => (f === 'back' ? 'front' : 'back'))}
          style={styles.pill}
        >
          <Text style={styles.pillText}>↻</Text>
        </TouchableOpacity>
      </View>

      {error && <Text style={styles.error}>{error}</Text>}

      <View style={styles.controls}>
        <TouchableOpacity
          accessible
          accessibilityRole="button"
          accessibilityLabel={scanning ? 'Turn Scan off' : 'Turn Scan on'}
          accessibilityState={{ selected: scanning }}
          onPress={() => setScanning((s) => !s)}
          style={[styles.scanBtn, scanning && styles.scanBtnActive]}
        >
          <Text style={[styles.scanText, scanning && styles.scanTextActive]}>
            {scanning ? '✦ Scanning' : '✦ Scan'}
          </Text>
        </TouchableOpacity>

        <ShutterButton
          variant="primary"
          size="lg"
          onPress={handleCapture}
          label={busy ? '' : 'Shoot'}
          loading={busy}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  camera: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  center: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 12,
  },
  heading: { color: '#ffffff', fontSize: 20, fontWeight: '700' },
  muted: { color: '#a8a8a8', fontSize: 14, textAlign: 'center', lineHeight: 20 },
  primaryBtn: {
    marginTop: 8,
    backgroundColor: '#1d4ed8',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
  },
  primaryText: { color: '#ffffff', fontWeight: '700' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  gridLine: { position: 'absolute', backgroundColor: 'rgba(255,255,255,0.22)' },
  v1: { left: '33.3%', top: 0, bottom: 0, width: StyleSheet.hairlineWidth },
  v2: { left: '66.6%', top: 0, bottom: 0, width: StyleSheet.hairlineWidth },
  h1: { top: '33.3%', left: 0, right: 0, height: StyleSheet.hairlineWidth },
  h2: { top: '66.6%', left: 0, right: 0, height: StyleSheet.hairlineWidth },
  topBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  pill: {
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  pillActive: { backgroundColor: '#ffffff' },
  pillText: { color: '#ffffff', fontSize: 13, fontWeight: '600' },
  error: {
    position: 'absolute',
    top: 100,
    left: 16,
    right: 16,
    color: '#ef4444',
    fontSize: 13,
    textAlign: 'center',
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 28,
    paddingTop: 16,
    alignItems: 'center',
    gap: 14,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  scanBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  scanBtnActive: { backgroundColor: '#ffffff', borderColor: '#ffffff' },
  scanText: { color: '#ffffff', fontSize: 13, fontWeight: '700' },
  scanTextActive: { color: '#000000' },
});
