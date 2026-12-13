/**
 * CameraPreview — full-screen camera viewfinder.
 * Spec: replica/design/components.md (CameraPreview)
 * Tokens only.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CameraView } from 'expo-camera';

type Props = {
  facing?: 'back' | 'front';
  permissionStatus: 'granted' | 'denied' | 'undetermined' | null;
  onRequestPermission: () => void;
  onSwitchCamera: () => void;
  children?: React.ReactNode;
};

export const CameraPreview = ({
  facing = 'back',
  permissionStatus,
  onRequestPermission,
  onSwitchCamera,
  children,
}: Props) => {
  if (permissionStatus === 'denied') {
    return (
      <View style={styles.permissionDenied}>
        <Text style={styles.title}>Camera permission needed</Text>
        <Text style={styles.body}>
          Allow camera access to scan and capture photos.
        </Text>
        <TouchableOpacity onPress={onRequestPermission} style={styles.grant}>
          <Text style={styles.grantText}>Allow camera</Text>
        </TouchableOpacity>
      </View>
    );
  }
  if (permissionStatus !== 'granted') {
    return (
      <View style={styles.loading}>
        <Text style={styles.body}>Opening camera…</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing}>
        {children}
      </CameraView>
      <TouchableOpacity onPress={onSwitchCamera} style={styles.switch}>
        <Text style={styles.switchText}>Switch camera</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  camera: { flex: 1 },
  switch: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  switchText: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  permissionDenied: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  loading: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: '#ffffff', fontSize: 18, fontWeight: '600', marginBottom: 8 },
  body: { color: '#a8a8a8', fontSize: 14, textAlign: 'center', marginBottom: 16 },
  grant: { backgroundColor: '#1d4ed8', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 999 },
  grantText: { color: '#ffffff', fontWeight: '600' },
});
