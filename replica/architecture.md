# Architecture: Framed Clone (a rebuild of Framed's core features)

Android camera/photography app: Scan composition finder → Develop film looks → contact sheet gallery.

## Stack

| layer | choice | why |
| --- | --- | --- |
| mobile | Expo (React Native) + TypeScript | Single codebase for Android, fast iteration, Expo SDK gives camera + filesystem + image manipulation out of the box |
| database | Expo SQLite (local, on device) | Camera app works offline; photos are large and belong on the device, not a remote server |
| local files | Expo FileSystem (app private dir) | Original + developed photo files stored on device, referenced by URI from SQLite |
| auth | None (device-local) for MVP | Personal camera app — no accounts needed; the phone is the user's identity |
| styling | NativeWind (Tailwind for RN) | Matches the tokens workflow from replica-design, fast UI iteration |
| image processing | expo-image-manipulator + custom native module | Film looks (grain, halation, light leaks) need pixel-level processing; start with manipulator, move to native for speed |
| camera | expo-camera | Maintained, supports torch, flash, aspect ratio, video/photo |
| cloud / sync | Supabase (optional, later) | Only if user wants cloud backup later; not in MVP scope |
| hosting | None (app store) | Android APK/AAB to Google Play, no web hosting needed |

One database: local SQLite on the device. No microservices.

## Schema

Tables: 4. Access rules: data-layer checks (SQLite has no RLS; the app layer enforces user owns everything since it's device-local).

See `replica/schema.sql`.

## API

Local-first app — no HTTP routes in MVP. Data layer is a set of async service functions (one per flow):

| function | does | who | input | output | flow |
| --- | --- | --- | --- | --- | --- |
| createPhoto(uri, width, height) | Insert new captured photo record | app | uri, dimensions | photo row | F01 |
| updatePhotoEdits(photoId, look, grain, halation, lightLeak) | Save develop settings | app | photoId + edits | updated row | F02 |
| getPhotos(sort, filter) | List contact sheet | app | sort/filter | photo rows | F03 |
| getPhotoDetail(photoId) | Full-screen photo | app | photoId | photo + edit session | F02/F03 |
| deletePhoto(photoId) | Remove photo + files | app | photoId | success | F03 |
| toggleFavorite(photoId) | Star/unstar photo | app | photoId | updated row | F03 |
| exportPhoto(photoId) | Save/share processed file | app | photoId | file URI | F02 |

Webhooks in: none (no Stripe/calendar in MVP). Webhooks out: none.
Jobs: none (no background sync in MVP; local-only).

## The parts that bite

- **Camera permissions:** Android camera + storage permissions must be requested at runtime; handle denied gracefully (can't scan/capture without camera).
- **Large file handling:** Photos are multi-MB; store as files on disk, only URIs in SQLite. Don't blobs.
- **Image processing performance:** Film looks (grain, halation, light leaks) on high-res photos can be slow; process on a background thread, show loading state, downscale for preview.
- **Offline-first:** Everything works without internet; cloud sync (Supabase) is v2.
- **Storage space:** User can fill device; show available space warning before capture, offer delete-from-gallery.
- **Aspect ratio / device variety:** Camera preview must handle notches, different screen ratios, front vs back camera.
- **EXIF/orientation:** Photos may be sideways depending on device; normalize orientation on save.

## Build order

1. **Vertical slice:** S02 (viewfinder) + S03 (frame guidance) + S04 (capture) → save one photo to S06 gallery. Tables: photos. Functions: createPhoto. Proves camera + storage work.
2. **Must-haves:** S05 develop (grain/halation/light leak sliders, look selector), S06 gallery grid, S07 detail view, S08 settings. Tables: photo_edits, looks, edit_sessions. Functions: updatePhotoEdits, getPhotos, getPhotoDetail, toggleFavorite.
3. **Should-haves:** Delete photo, before/after toggle, undo edit, share to other apps, Android waitlist signup screen.
4. **Could-haves:** Custom resolution export, batch edit.
5. **Fixes from replica-entrepreneur:** After competitor review research runs.

**Summary:** Stack: Expo (RN) + SQLite local + TypeScript. Tables: 4. Routes: 0 HTTP (local service functions). Riskiest parts: camera permissions, image-processing performance, large-file/storage handling. Next step: `/replica-design`.
