# Recon map: Framed (Android)

Scope: Whole app — Scan (AI composition finder), Develop (film looks/grain/halation/light leaks), contact sheet gallery, settings, export
For: User's own camera/photography app business on Android
Date: 2026-12-12

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| 1 | Marketing site | https://shootframed.com/ | Core loop: Scan + Develop, "The camera with an eye", contact sheet, 250,000+ photographers claim, Android waitlist |
| 2 | App Store listing | (iOS reference) | Reference screenshots of Scan/Develop/contact sheet screens |
| 3 | Google Play waitlist | https://shootframed.com/ | Android waitlist link on marketing site |

## Core loop

Open camera → tap Scan (AI finds a composition inside the scene and guides you where to move) → capture → Develop it like film (looks, grain, halation, light leaks) → save to contact sheet gallery.

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Splash / onboarding | App launch | Intro + permissions (camera, storage) | permission dialog, skip/continue | empty, permission denied |
| S02 | Camera viewfinder (Scan mode) | After onboarding | Live preview, find composition | camera preview, shutter button, frame overlay, Scan toggle | empty, loading, filled |
| S03 | Frame guidance overlay | During Scan | AI marks where to move phone | composition frame, move arrows/directions, tap ✦ | empty, filled, error |
| S04 | Capture / result preview | After shutter | Review captured photo | photo preview, retake, develop button | filled, error |
| S05 | Develop / edit | From result preview | Apply film look, grain, halation, light leaks | look selector, sliders, before/after toggle | filled, processing |
| S06 | Contact sheet gallery | Home after capture | Browse all photos | photo grid, thumbnail, select, delete | empty, filled, loading |
| S07 | Photo detail | Tap thumbnail in gallery | Full-screen view | full image, favorite, edit, share | filled, error |
| S08 | Settings | From gallery/profile | App preferences | look defaults, save resolution, waitlist signup | default, edited |
| S09 | Export / save | From photo detail | Save/share processed photo | save to gallery, share sheet | success, error |

## Flows

```
F01 Scan and capture a photo
    S02 viewfinder -> S03 frame guidance -> S04 capture -> S05 develop -> S06 gallery
    happy path clicks: 5 (tap Scan, move to frame, tap shutter, tap Develop, save)
    edge: no frames found, camera permission denied, storage full, low light
```

```
F02 Develop an existing photo
    S06 gallery -> S07 detail -> S05 edit -> S06 save
    happy path clicks: 4 (open photo, edit, apply look, save)
    edge: undo look, reset to original, export fail
```

```
F03 Browse contact sheet
    S06 gallery -> S07 detail -> S06
    happy path clicks: 2 (open photo, back)
    edge: empty gallery (first time), many photos scrolling
```

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| Camera preview | full-screen, with overlay | default, loading, permission denied | S02 |
| Shutter button | primary, recording | default, pressed, disabled | S02 |
| Frame overlay / composition guide | AI frame, move arrows | scanning, locked, none found | S03 |
| Look selector | film looks grid, chips | selected, unselected | S05 |
| Slider | grain, halation, light leak | default, dragging | S05 |
| Before/after toggle | split, full | before, after | S05 |
| Contact sheet grid | photo grid | empty, filled, loading | S06 |
| Photo thumbnail | with favorite badge | selected, unselected, favorited | S06 |
| Waitlist form | email input | default, submitted, error | S08/S09 |

## Inferred data model

```
Photo  id, uri, captured_at, width, height, look_applied, grain, halation,
       light_leak, is_favorite, developed_at, file_size
       evidence: S04 result preview, S05 edit controls, S06 gallery
       confidence: medium (UI-visible fields inferred from controls)
```

```
Look / Preset  id, name, strength, is_builtin
               evidence: S05 look selector
               confidence: medium
```

```
EditSession  photo_id, look, grain, halation, light_leak, saved_at
             evidence: S05 develop flow
             confidence: medium
```

Relationships: Photo 1-n EditSession, Look 1-n Photo (via look_applied)

## Feature matrix

See `features.csv`. Must: 10, should: 6, could: 4, skip: 2.

## Out of scope (cannot or should not be cloned)

- Breakline Ventures brand name "Framed", logo, trademark — clone gets its own name/brand (/replica-brand)
- The trained AI model weights behind composition finding — functionality can be rebuilt clean-room, model itself is their IP
- iOS-only integrations (e.g., iCloud Photos, Apple depth data) — replaced with Android equivalents (Google Photos, Camera2 API)
- Licensed film stock looks / proprietary film emulations — create original looks instead
- The 250,000+ photographer network / community — that's their network, not a feature you can rebuild

## Size

Screens 9, flows 3, entities 3. Hard parts: real-time camera composition AI, film-look rendering performance, contact sheet scrolling with many photos. Size: M (a few weeks). Next step: `/replica-architect`.
