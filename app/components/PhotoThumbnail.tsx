/**
 * PhotoThumbnail — single gallery item with favorite badge.
 * Spec: replica/design/components.md (PhotoThumbnail)
 * Tokens only.
 */

import React from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import type { Photo } from '../data/photoService';

type Props = {
  photo: Photo;
  onPress: () => void;
  selected?: boolean;
};

export const PhotoThumbnail = ({ photo, onPress, selected = false }: Props) => {
  return (
    <TouchableOpacity
      accessible
      accessibilityRole="button"
      accessibilityLabel={`Photo, captured ${new Date(photo.capturedAt).toLocaleDateString()}`}
      onPress={onPress}
      style={[
        styles.container,
        selected && styles.selected,
      ]}
    >
      <Image
        source={{ uri: photo.developedUri ?? photo.uri }}
        style={styles.image}
        alt={`Photo thumbnail ${photo.id}`}
      />
      {photo.isFavorite && <View style={styles.favoriteBadge} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { width: 100, height: 100, borderRadius: 10, margin: 4, overflow: 'hidden', borderWidth: 1, borderColor: '#2a2a2a' },
  selected: { borderColor: '#1d4ed8', borderWidth: 2 },
  image: { width: '100%', height: '100%' },
  favoriteBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 20,
    height: 20,
    backgroundColor: '#ef4444',
    borderRadius: 10,
  },
});
