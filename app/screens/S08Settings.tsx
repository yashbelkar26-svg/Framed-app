/**
 * S08 — Settings. Defaults that shape every future frame.
 * Spec: replica/recon.md (S08)
 * States: default, edited, storage warning.
 */

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SettingsRow } from '../components/SettingsRow';
import type { Look } from '../data/photoService';

const RESOLUTIONS = ['Full', '2048 px', '1080 px'] as const;
export type SaveResolution = (typeof RESOLUTIONS)[number];

export type Settings = {
  defaultLookId: string | null;
  saveResolution: SaveResolution;
  gridLines: boolean;
  haptics: boolean;
  keepOriginal: boolean;
};

export const DEFAULT_SETTINGS: Settings = {
  defaultLookId: null,
  saveResolution: 'Full',
  gridLines: true,
  haptics: true,
  keepOriginal: true,
};

export const S08Settings = ({
  settings,
  looks,
  photoCount,
  storageBytes,
  onChange,
}: {
  settings: Settings;
  looks: Look[];
  photoCount: number;
  storageBytes: number;
  onChange: (next: Settings) => void;
}) => {
  const set = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    onChange({ ...settings, [key]: value });

  const cycleLook = () => {
    const ids = [null, ...looks.map((l) => l.id)];
    const idx = ids.indexOf(settings.defaultLookId);
    set('defaultLookId', ids[(idx + 1) % ids.length]);
  };

  const cycleResolution = () => {
    const idx = RESOLUTIONS.indexOf(settings.saveResolution);
    set('saveResolution', RESOLUTIONS[(idx + 1) % RESOLUTIONS.length]);
  };

  const lookName =
    looks.find((l) => l.id === settings.defaultLookId)?.name ?? 'None (develop each photo)';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.section}>Develop</Text>
        <SettingsRow
          title="Default look"
          subtitle={lookName}
          onPress={cycleLook}
        />
        <SettingsRow
          title="Save resolution"
          subtitle={`${settings.saveResolution} · originals ${settings.keepOriginal ? 'kept' : 'discarded'}`}
          onPress={cycleResolution}
        />
        <SettingsRow
          title="Keep originals"
          subtitle="Keeps the unedited file next to the developed one"
          type="toggle"
          value={settings.keepOriginal}
          onToggle={(v) => set('keepOriginal', v)}
        />

        <Text style={styles.section}>Camera</Text>
        <SettingsRow
          title="Grid lines"
          subtitle="Thirds grid over the viewfinder"
          type="toggle"
          value={settings.gridLines}
          onToggle={(v) => set('gridLines', v)}
        />
        <SettingsRow
          title="Haptics"
          subtitle="A tap when the frame locks"
          type="toggle"
          value={settings.haptics}
          onToggle={(v) => set('haptics', v)}
        />

        <Text style={styles.section}>Storage</Text>
        <SettingsRow
          title="Contact sheet"
          subtitle={`${photoCount} ${photoCount === 1 ? 'frame' : 'frames'} · ${formatBytes(storageBytes)} on this device`}
        />

        <Text style={styles.section}>About</Text>
        <SettingsRow title="Version" subtitle="1.0.0 (Android)" />
        <Text style={styles.footnote}>
          Development copy. Photos never leave this device.
        </Text>
      </ScrollView>
    </View>
  );
};

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
  },
  scroll: { paddingBottom: 32 },
  section: {
    color: '#a8a8a8',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 8,
  },
  footnote: {
    color: '#8e8e8e',
    fontSize: 12,
    paddingHorizontal: 16,
    paddingTop: 16,
    lineHeight: 18,
  },
});
