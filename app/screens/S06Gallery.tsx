/**
 * S06 — Contact sheet gallery. Browse every photo as a contact sheet.
 * Spec: replica/recon.md (S06), flow F03
 * States: empty (first run), loading, filled, filtered-empty.
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { ContactSheetGrid } from '../components/ContactSheetGrid';
import type { Photo, PhotoFilter } from '../data/photoService';

const FILTERS: { id: PhotoFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'favorites', label: 'Starred' },
  { id: 'edited', label: 'Developed' },
];

export const S06Gallery = ({
  photos,
  loading,
  onPhotoPress,
  onScan,
}: {
  photos: Photo[];
  loading: boolean;
  onPhotoPress: (photo: Photo) => void;
  onScan: () => void;
}) => {
  const [filter, setFilter] = useState<PhotoFilter>('all');

  const visible = photos.filter((p) => {
    if (filter === 'favorites') return p.isFavorite;
    if (filter === 'edited') return p.developedUri != null;
    return true;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Contact sheet</Text>
          <Text style={styles.subtitle}>
            {visible.length} {visible.length === 1 ? 'frame' : 'frames'}
            {filter !== 'all' ? ` · ${FILTERS.find((f) => f.id === filter)?.label}` : ''}
          </Text>
        </View>
        <TouchableOpacity
          accessible
          accessibilityRole="button"
          accessibilityLabel="Scan a new photo"
          onPress={onScan}
          style={styles.scanBtn}
        >
          <Text style={styles.scanText}>✦ Scan</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f.id}
            accessible
            accessibilityRole="button"
            accessibilityState={{ selected: filter === f.id }}
            onPress={() => setFilter(f.id)}
            style={[styles.chip, filter === f.id && styles.chipActive]}
          >
            <Text style={[styles.chipText, filter === f.id && styles.chipTextActive]}>
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.grid}>
        {photos.length === 0 && !loading ? (
          <ContactSheetGrid photos={[]} empty onPhotoPress={onPhotoPress} />
        ) : visible.length === 0 && !loading ? (
          <View style={styles.filteredEmpty}>
            <Text style={styles.filteredEmptyTitle}>Nothing here yet</Text>
            <Text style={styles.filteredEmptyBody}>
              {filter === 'favorites'
                ? 'Star a photo and it shows up in this sheet.'
                : 'Develop a photo and it shows up in this sheet.'}
            </Text>
            <TouchableOpacity onPress={() => setFilter('all')} style={styles.clearBtn}>
              <Text style={styles.clearText}>Show all</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ContactSheetGrid photos={visible} loading={loading} onPhotoPress={onPhotoPress} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
  },
  title: { color: '#ffffff', fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  subtitle: { color: '#a8a8a8', fontSize: 13, marginTop: 2 },
  scanBtn: {
    backgroundColor: '#1d4ed8',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  scanText: { color: '#ffffff', fontWeight: '700', fontSize: 14 },
  filters: { paddingHorizontal: 16, gap: 8, paddingBottom: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    backgroundColor: '#141414',
  },
  chipActive: { backgroundColor: '#ffffff', borderColor: '#ffffff' },
  chipText: { color: '#a8a8a8', fontSize: 13, fontWeight: '600' },
  chipTextActive: { color: '#000000' },
  grid: { flex: 1 },
  filteredEmpty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  filteredEmptyTitle: { color: '#ffffff', fontSize: 20, fontWeight: '600', marginBottom: 8 },
  filteredEmptyBody: {
    color: '#a8a8a8',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  clearBtn: {
    borderWidth: 1,
    borderColor: '#8e8e8e',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  clearText: { color: '#ffffff', fontWeight: '600', fontSize: 14 },
});
