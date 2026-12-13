/**
 * Photo data layer — Framed clone (Android, Expo SQLite local-first).
 *
 * Fake in-memory implementation for the vertical slice. Swapping in the real
 * SQLite layer changes no screen code because signatures stay identical.
 *
 * Matches replica/architecture.md service functions.
 */

export const makeId = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export type Look = {
  id: string;
  name: string;
  description: string | null;
  isBuiltin: boolean;
  defaultStrength: number;
};

export type Photo = {
  id: string;
  uri: string;
  developedUri: string | null;
  width: number;
  height: number;
  fileSize: number;
  lookApplied: string | null;
  grain: number;
  halation: number;
  lightLeak: number;
  isFavorite: boolean;
  capturedAt: number;
  developedAt: number | null;
  createdAt: number;
  updatedAt: number;
};

export type EditSession = {
  id: string;
  photoId: string;
  lookId: string | null;
  grain: number;
  halation: number;
  lightLeak: number;
  savedAt: number;
  createdAt: number;
};

export type PhotoFilter = 'all' | 'favorites' | 'edited';
export type PhotoSort = 'newest' | 'oldest' | 'favorites-first';

// ---------------------------------------------------------------------------
// Seed looks (built-in film looks, original names — not copied from any app)
// ---------------------------------------------------------------------------

const SEED_LOOKS: Look[] = [
  {
    id: 'look-warm',
    name: 'Warm Sun',
    description: 'Golden tone, soft highlight rolloff',
    isBuiltin: true,
    defaultStrength: 1.0,
  },
  {
    id: 'look-cool',
    name: 'Cool Moon',
    description: 'Blue-grey tone, muted shadows',
    isBuiltin: true,
    defaultStrength: 1.0,
  },
  {
    id: 'look-mono',
    name: 'Monochrome',
    description: 'Black and white, grain forward',
    isBuiltin: true,
    defaultStrength: 1.0,
  },
  {
    id: 'look-vivid',
    name: 'Vivid',
    description: 'Saturated, contrast pushed',
    isBuiltin: true,
    defaultStrength: 0.8,
  },
];

// ---------------------------------------------------------------------------
// In-memory store (replaced by SQLite in replica-backend)
// ---------------------------------------------------------------------------

let photos: Photo[] = [];
let editSessions: EditSession[] = [];
let looks: Look[] = [...SEED_LOOKS];

const now = () => Date.now();

// ---------------------------------------------------------------------------
// Service functions (signatures from replica/architecture.md)
// ---------------------------------------------------------------------------

export const getLooks = (): Look[] => looks;

export const createPhoto = ({
  uri,
  width,
  height,
  fileSize,
}: {
  uri: string;
  width: number;
  height: number;
  fileSize: number;
}): Photo => {
  const photo: Photo = {
    id: makeId(),
    uri,
    developedUri: null,
    width,
    height,
    fileSize,
    lookApplied: null,
    grain: 0,
    halation: 0,
    lightLeak: 0,
    isFavorite: false,
    capturedAt: now(),
    developedAt: null,
    createdAt: now(),
    updatedAt: now(),
  };
  photos = [photo, ...photos];
  return photo;
};

export const updatePhotoEdits = ({
  photoId,
  look,
  grain,
  halation,
  lightLeak,
}: {
  photoId: string;
  look: string | null;
  grain: number;
  halation: number;
  lightLeak: number;
}): Photo | null => {
  const idx = photos.findIndex((p) => p.id === photoId);
  if (idx === -1) return null;
  const updated: Photo = {
    ...photos[idx],
    lookApplied: look,
    grain,
    halation,
    lightLeak,
    developedAt: now(),
    updatedAt: now(),
  };
  photos = photos.map((p) => (p.id === photoId ? updated : p));

  // record edit session
  const session: EditSession = {
    id: makeId(),
    photoId,
    lookId: look,
    grain,
    halation,
    lightLeak,
    savedAt: now(),
    createdAt: now(),
  };
  editSessions = [session, ...editSessions];

  return updated;
};

export const getPhotos = ({
  sort = 'newest',
  filter = 'all',
}: { sort?: PhotoSort; filter?: PhotoFilter } = {}): Photo[] => {
  let result = [...photos];

  if (filter === 'favorites') {
    result = result.filter((p) => p.isFavorite);
  } else if (filter === 'edited') {
    result = result.filter((p) => p.developedUri != null);
  }

  if (sort === 'newest') {
    result.sort((a, b) => b.capturedAt - a.capturedAt);
  } else if (sort === 'oldest') {
    result.sort((a, b) => a.capturedAt - b.capturedAt);
  } else if (sort === 'favorites-first') {
    result.sort((a, b) => (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0) || b.capturedAt - a.capturedAt);
  }

  return result;
};

export const getPhotoDetail = (photoId: string): Photo | null => {
  return photos.find((p) => p.id === photoId) ?? null;
};

export const deletePhoto = (photoId: string): boolean => {
  const before = photos.length;
  photos = photos.filter((p) => p.id !== photoId);
  editSessions = editSessions.filter((s) => s.photoId !== photoId);
  return photos.length < before;
};

export const toggleFavorite = (photoId: string): Photo | null => {
  const idx = photos.findIndex((p) => p.id === photoId);
  if (idx === -1) return null;
  const updated: Photo = { ...photos[idx], isFavorite: !photos[idx].isFavorite, updatedAt: now() };
  photos = photos.map((p) => (p.id === photoId ? updated : p));
  return updated;
};

export const exportPhoto = (photoId: string): { success: boolean; uri: string | null } => {
  const photo = photos.find((p) => p.id === photoId);
  if (!photo) return { success: false, uri: null };
  // In the real layer this copies the developed file to the public gallery.
  return { success: true, uri: photo.developedUri ?? photo.uri };
};

export const getEditSessionsForPhoto = (photoId: string): EditSession[] => {
  return editSessions.filter((s) => s.photoId === photoId).sort((a, b) => b.savedAt - a.savedAt);
};

export const seedPhoto = (overrides: Partial<Photo> = {}): Photo => {  const photo: Photo = {
    id: makeId(),
    uri: 'file:///data/user/0/ai.antigem/files/home/projects/framed-clone/seed/sample.jpg',
    developedUri: null,
    width: 3024,
    height: 4032,
    fileSize: 2_400_000,
    lookApplied: null,
    grain: 0,
    halation: 0,
    lightLeak: 0,
    isFavorite: false,
    capturedAt: now() - 1000 * 60 * 60 * 24,
    developedAt: null,
    createdAt: now(),
    updatedAt: now(),
    ...overrides,
  };
  photos = [photo, ...photos];
  return photo;
};

// ---------------------------------------------------------------------------
// Persistence hooks — App.tsx hydrates from AsyncStorage on boot and writes
// the whole array back after every mutation. Swap for SQLite later; the
// screen contract does not change.
// ---------------------------------------------------------------------------

export const hydrate = (rows: Photo[]): void => {
  photos = Array.isArray(rows) ? rows : [];
};

export const getAllPhotos = (): Photo[] => photos;

export const setDevelopedUri = (photoId: string, uri: string, fileSize: number): Photo | null => {
  const idx = photos.findIndex((p) => p.id === photoId);
  if (idx === -1) return null;
  const updated: Photo = {
    ...photos[idx],
    developedUri: uri,
    fileSize,
    developedAt: now(),
    updatedAt: now(),
  };
  photos = photos.map((p) => (p.id === photoId ? updated : p));
  return updated;
};

export const totalStorageBytes = (): number =>
  photos.reduce((sum, p) => sum + (p.fileSize || 0), 0);
