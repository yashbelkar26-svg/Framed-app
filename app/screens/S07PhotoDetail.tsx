/**
 * S07 — Photo detail. Full-screen frame with favorite, edit, share, delete.
 * Spec: replica/recon.md (S07), flow F02/F03
 * States: filled, deleting (confirm), error.
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { PhotoDetail } from '../components/PhotoDetail';
import type { Photo } from '../data/photoService';

export const S07PhotoDetail = ({
  photo,
  onBack,
  onFavorite,
  onEdit,
  onShare,
  onDelete,
}: {
  photo: Photo;
  onBack: () => void;
  onFavorite: () => void;
  onEdit: () => void;
  onShare: () => void;
  onDelete: () => void;
}) => {
  const [confirming, setConfirming] = useState(false);

  return (
    <View style={styles.container}>
      <PhotoDetail
        photo={photo}
        onBack={onBack}
        onFavorite={onFavorite}
        onEdit={onEdit}
        onShare={onShare}
      />

      <View style={styles.meta}>
        <Text style={styles.metaText}>
          {new Date(photo.capturedAt).toLocaleDateString()} · {photo.width}×{photo.height}
        </Text>
        {photo.developedAt != null && (
          <Text style={styles.metaDeveloped}>Developed</Text>
        )}
      </View>

      <TouchableOpacity
        accessible
        accessibilityRole="button"
        accessibilityLabel="Delete photo"
        onPress={() => setConfirming(true)}
        style={styles.deleteBtn}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>

      <Modal visible={confirming} transparent animationType="fade" onRequestClose={() => setConfirming(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Delete this frame?</Text>
            <Text style={styles.modalBody}>The photo and its edits are removed from this device.</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => setConfirming(false)}
                style={styles.modalCancel}
              >
                <Text style={styles.modalCancelText}>Keep</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setConfirming(false);
                  onDelete();
                }}
                style={styles.modalDelete}
              >
                <Text style={styles.modalDeleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  meta: {
    position: 'absolute',
    bottom: 84,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaText: { color: '#a8a8a8', fontSize: 12 },
  metaDeveloped: { color: '#22c55e', fontSize: 12, fontWeight: '700' },
  deleteBtn: {
    position: 'absolute',
    bottom: 24,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.5)',
    backgroundColor: 'rgba(239,68,68,0.12)',
  },
  deleteText: { color: '#ef4444', fontSize: 14, fontWeight: '700' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#141414',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  modalTitle: { color: '#ffffff', fontSize: 18, fontWeight: '700', marginBottom: 8 },
  modalBody: { color: '#a8a8a8', fontSize: 14, marginBottom: 20 },
  modalActions: { flexDirection: 'row', gap: 12 },
  modalCancel: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    alignItems: 'center',
  },
  modalCancelText: { color: '#ffffff', fontWeight: '600' },
  modalDelete: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: '#ef4444',
    alignItems: 'center',
  },
  modalDeleteText: { color: '#ffffff', fontWeight: '700' },
});
