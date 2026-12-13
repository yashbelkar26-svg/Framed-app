/**
 * PhotoDetail — full-screen photo view with favorite/edit/share.
 * Spec: replica/design/components.md (PhotoDetail)
 * Tokens only.
 */

import React from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import type { Photo } from '../data/photoService';

type Props = {
  photo: Photo;
  onFavorite: () => void;
  onEdit: () => void;
  onShare: () => void;
  onBack: () => void;
};

export const PhotoDetail = ({ photo, onFavorite, onEdit, onShare, onBack }: Props) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.back}>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>
      <Image
        source={{ uri: photo.developedUri ?? photo.uri }}
        style={styles.image}
        alt={`Photo ${photo.id}`}
      />
      <View style={styles.overlay}>
        <View style={styles.actions}>
          <TouchableOpacity onPress={onFavorite} style={styles.iconBtn}>
            <Text style={styles.iconText}>{photo.isFavorite ? '★' : '☆'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onEdit} style={styles.iconBtn}>
            <Text style={styles.iconText}>✎</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onShare} style={styles.iconBtn}>
            <Text style={styles.iconText}>↗</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  image: { flex: 1 },
  back: {
    position: 'absolute',
    top: 48,
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 999,
  },
  backText: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconBtn: { padding: 12 },
  iconText: { fontSize: 24, color: '#ffffff' },
});
