/**
 * ContactSheetGrid — photo grid gallery.
 * Spec: replica/design/components.md (ContactSheetGrid)
 * Tokens only.
 */

import React from 'react';
import { FlatList, View, StyleSheet, ActivityIndicator } from 'react-native';
import type { Photo } from '../data/photoService';
import { EmptyState } from './EmptyState';
import { PhotoThumbnail } from './PhotoThumbnail';

type Props = {
  photos: Photo[];
  loading?: boolean;
  empty?: boolean;
  onPhotoPress: (photo: Photo) => void;
};

export const ContactSheetGrid = ({ photos, loading = false, empty = false, onPhotoPress }: Props) => {
  if (loading) {
    return (
      <View style={styles.skeletonContainer}>
        {[...Array(6)].map((_, i) => (
          <View key={i} style={styles.skeleton} />
        ))}
      </View>
    );
  }
  if (empty) {
    return <EmptyState type="no-photos" />;
  }
  return (
    <FlatList
      data={photos}
      keyExtractor={(item) => item.id}
      numColumns={3}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <PhotoThumbnail photo={item} onPress={() => onPhotoPress(item)} />
      )}
    />
  );
};

const styles = StyleSheet.create({
  list: { padding: 8 },
  skeletonContainer: {
    padding: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
  skeleton: { width: 100, height: 100, backgroundColor: '#2a2a2a', borderRadius: 10, margin: 4 },
});
