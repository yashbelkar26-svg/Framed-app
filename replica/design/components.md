# Component specs — Framed clone (Android camera app)

Every component below is built from the recon screen list (S01–S09). Tokens come
from `tokens.json`; values use role names, never raw hex. Built once in
isolation (Expo + NativeWind + Storybook-ish preview) before any screen.

---

## ShutterButton
**Used on:** S02

| property | spec |
| --- | --- |
| variants | primary (filled accent), secondary (ghost ring) |
| sizes | md 64dp, lg 80dp (camera shutter is large, thumb-reachable) |
| states | default, pressed (scale 0.92), disabled, loading (spinner inside, keeps label) |
| tokens | bg accent / surface, text on-accent / text, radius pill, font base/700 |
| a11y | real `<TouchableOpacity>` with role="button", visible focus ring (2px accent), label announced by screen reader, loading keeps the label |
| notes | Bottom-anchored, thumb zone. Long-press could trigger video later (could-have). |

---

## FrameOverlay (composition guide)
**Used on:** S03

| property | spec |
| --- | --- |
| variants | ai-frame (AI-detected rectangle), manual-grid (rule-of-thirds) |
| sizes | fills camera preview |
| states | scanning (animated dashed border), locked (solid accent), none-found (subtle pulse, text-muted) |
| tokens | border accent, bg transparent, radius sm |
| a11y | Live region announces "frame found, move phone left/right"; color never the only cue — arrows and text too |

---

## CameraPreview
**Used on:** S02

| property | spec |
| --- | --- |
| variants | back-camera, front-camera |
| sizes | full screen (width 100%, height 100%) |
| states | default, loading (camera starting), permission-denied (placeholder + request button) |
| tokens | bg bg, border border |
| a11y | Screen reader announces when camera starts/stops; permission-denied state is focusable and actionable |

---

## LookSelector (film looks)
**Used on:** S05

| property | spec |
| --- | --- |
| variants | chips (horizontal scroll), grid (2-column) |
| sizes | sm 40dp, md 48dp |
| states | selected (accent ring + check), unselected (border), disabled |
| tokens | border border-input / accent, bg surface, text text, radius md |
| a11y | Each chip is a real button with aria-pressed; selected look announced |

---

## Slider (grain / halation / light leak)
**Used on:** S05

| property | spec |
| --- | --- |
| variants | horizontal |
| sizes | md (track 4dp, thumb 20dp) |
| states | default, dragging (thumb scales 1.1), disabled |
| tokens | track border-input, thumb accent, bg surface |
| a11y | Accessible value readout, step announcements, works with directional pad |

---

## BeforeAfterToggle
**Used on:** S05

| property | spec |
| --- | --- |
| variants | split (left/right), full (overlay fade) |
| sizes | md |
| states | before, after |
| tokens | bg surface, text text-muted / text, radius sm |
| a11y | Role="switch", announces "before" / "after" on toggle |

---

## ContactSheetGrid
**Used on:** S06

| property | spec |
| --- | --- |
| variants | 3-column (portrait), 4-column (tablet/landscape) |
| sizes | sm 80dp, md 100dp thumbnail |
| states | empty (illustration + text), loading (skeleton), filled, error |
| tokens | bg surface, border border, radius md |
| a11y | Each thumbnail a button with photo alt text; focus moves logically through grid |

---

## PhotoThumbnail
**Used on:** S06 (inside ContactSheetGrid)

| property | spec |
| --- | --- |
| variants | default, favorite (star badge), selected (accent ring) |
| sizes | md 100dp |
| states | default, pressed, selected, loading |
| tokens | bg surface, border border / accent, radius sm |
| a11y | Favorite state announced; long-press context menu (delete, share, favorite) |

---

## PhotoDetail
**Used on:** S07

| property | spec |
| --- | --- |
| variants | full-screen |
| sizes | fills screen |
| states | filled, error (failed to load) |
| tokens | bg bg, text text, radius 0 (edge to edge) |
| a11y | Double-tap to zoom, pinch announced, favorite/edit/share buttons accessible |

---

## BottomNav / TabBar
**Used on:** S06, S08

| property | spec |
| --- | --- |
| variants | 3-tab (gallery, camera, settings) |
| sizes | md 56dp height |
| states | active (accent icon + text), inactive (text-muted) |
| tokens | bg surface, border border, text text-muted / accent, radius 0 |
| a11y | Each tab a button with aria-selected; screen reader announces current tab |

---

## SettingsRow
**Used on:** S08

| property | spec |
| --- | --- |
| variants | toggle, select, plain |
| sizes | md 48dp height |
| states | default, disabled, loading |
| tokens | bg surface, border border, text text, text-muted text-muted, radius md |
| a11y | Label + value announced; toggle has role="switch" |

---

## PermissionDialog
**Used on:** S01

| property | spec |
| --- | --- |
| variants | camera, storage |
| sizes | md |
| states | default, granted, denied |
| tokens | bg surface, border border, text text, danger danger, radius lg |
| a11y | Focus trapped in dialog; deny action clearly labeled; grant button accent |

---

## EmptyState
**Used on:** S06 (first time, no photos)

| property | spec |
| --- | --- |
| variants | no-photos, error |
| sizes | md |
| states | default |
| tokens | bg surface, text text-muted, text-lg text, radius md |
| a11y | Heading + description announced; primary action button focused on open |

---

**Notes:**
- Colors never used alone as the only cue — every state also has shape, text, or motion.
- Focus rings are 2px accent on all interactive elements.
- Open icon set (Lucide/Phosphor) for icons — no original app icons traced.
- Fonts: Inter stack (open), never the original's proprietary font.
- Copy written fresh — no original labels or empty-state text reused.
