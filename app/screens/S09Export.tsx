/**
 * S09 — Export. Save the developed frame or share it to another app.
 * Spec: replica/recon.md (S09)
 * States: ready, saving, success, error.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import type { Photo } from '../data/photoService';

type Props = {
  photo: Photo;
  visible: boolean;
  onClose: () => void;
  onSave: (photo: Photo) => Promise<{ success: boolean; uri?: string; error?: string }>;
  onShare: (photo: Photo) => Promise<{ success: boolean; error?: string }>;
};

export const S09Export = ({ photo, visible, onClose, onSave, onShare }: Props) => {
  const [state, setState] = useState<'ready' | 'working' | 'done' | 'error'>('ready');
  const [message, setMessage] = useState<string | null>(null);

  const reset = () => {
    setState('ready');
    setMessage(null);
  };

  const handleSave = async () => {
    setState('working');
    setMessage(null);
    const result = await onSave(photo);
    if (result.success) {
      setState('done');
      setMessage('Saved to your photos.');
    } else {
      setState('error');
      setMessage(result.error ?? 'Could not save. Check storage permission.');
    }
  };

  const handleShare = async () => {
    setState('working');
    setMessage(null);
    const result = await onShare(photo);
    if (result.success) {
      reset();
    } else {
      setState('error');
      setMessage(result.error ?? 'Sharing is not available right now.');
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>Export</Text>

          <View style={styles.previewRow}>
            <Image
              source={{ uri: photo.developedUri ?? photo.uri }}
              style={styles.preview}
              alt="Frame to export"
            />
            <View style={styles.previewMeta}>
              <Text style={styles.metaLine}>{photo.width}×{photo.height}</Text>
              <Text style={styles.metaLine}>
                {photo.lookApplied ? 'Developed look' : 'Original'}
              </Text>
              <Text style={styles.metaMuted}>
                {photo.grain > 0 ? `Grain ${Math.round(photo.grain * 100)}% · ` : ''}
                {photo.halation > 0 ? `Halation ${Math.round(photo.halation * 100)}% · ` : ''}
                {photo.lightLeak > 0 ? `Leak ${Math.round(photo.lightLeak * 100)}%` : ''}
              </Text>
            </View>
          </View>

          {message && (
            <Text style={[styles.message, state === 'error' && styles.messageError]}>
              {message}
            </Text>
          )}

          <TouchableOpacity
            accessible
            accessibilityRole="button"
            accessibilityLabel="Save to photos"
            onPress={handleSave}
            disabled={state === 'working'}
            style={[styles.primaryBtn, state === 'working' && styles.btnDisabled]}
          >
            {state === 'working' ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.primaryText}>
                {state === 'done' ? 'Saved — save again' : 'Save to photos'}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            accessible
            accessibilityRole="button"
            accessibilityLabel="Share to another app"
            onPress={handleShare}
            disabled={state === 'working'}
            style={styles.secondaryBtn}
          >
            <Text style={styles.secondaryText}>Share to another app</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: '#141414',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2a2a2a',
    marginBottom: 16,
  },
  title: { color: '#ffffff', fontSize: 20, fontWeight: '700', marginBottom: 16 },
  previewRow: { flexDirection: 'row', gap: 16, marginBottom: 20 },
  preview: { width: 88, height: 110, borderRadius: 8, backgroundColor: '#000000' },
  previewMeta: { flex: 1, justifyContent: 'center', gap: 4 },
  metaLine: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  metaMuted: { color: '#a8a8a8', fontSize: 12, marginTop: 2 },
  message: { color: '#22c55e', fontSize: 13, marginBottom: 12 },
  messageError: { color: '#ef4444' },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnDisabled: { opacity: 0.7 },
  primaryText: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
  secondaryBtn: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    marginBottom: 10,
  },
  secondaryText: { color: '#ffffff', fontSize: 15, fontWeight: '600' },
  closeBtn: { alignItems: 'center', paddingVertical: 10 },
  closeText: { color: '#a8a8a8', fontSize: 14, fontWeight: '600' },
});
