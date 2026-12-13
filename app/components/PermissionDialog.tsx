/**
 * PermissionDialog — camera/storage permission request.
 * Spec: replica/design/components.md (PermissionDialog)
 * Tokens only.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = {
  type: 'camera' | 'storage';
  visible: boolean;
  onGrant: () => void;
  onDeny: () => void;
};

export const PermissionDialog = ({ type, visible, onGrant, onDeny }: Props) => {
  if (!visible) return null;
  const isCamera = type === 'camera';
  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <Text style={styles.title}>
          {isCamera ? 'Camera access' : 'Storage access'}
        </Text>
        <Text style={styles.body}>
          {isCamera
            ? 'Let the app use your camera to scan and capture photos.'
            : 'Save photos to your device gallery.'}
        </Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={onDeny} style={styles.deny}>
            <Text style={styles.denyText}>Not now</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onGrant} style={styles.grant}>
            <Text style={styles.grantText}>Allow</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: '#141414', padding: 24, borderRadius: 16, width: 300, borderWidth: 1, borderColor: '#2a2a2a' },
  title: { color: '#ffffff', fontSize: 18, fontWeight: '600', marginBottom: 8 },
  body: { color: '#a8a8a8', fontSize: 14, lineHeight: 20, marginBottom: 20 },
  actions: { flexDirection: 'row', gap: 10 },
  deny: { flex: 1, paddingVertical: 10, borderRadius: 999, borderWidth: 1, borderColor: '#8e8e8e', alignItems: 'center' },
  grant: { flex: 1, paddingVertical: 10, borderRadius: 999, backgroundColor: '#1d4ed8', alignItems: 'center' },
  denyText: { color: '#a8a8a8', fontWeight: '600' },
  grantText: { color: '#ffffff', fontWeight: '600' },
});
