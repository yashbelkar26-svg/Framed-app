-- Framed clone schema (Android, Expo SQLite local-first)
-- Run once on app install / migration v1

PRAGMA foreign_keys = ON;

-- Looks / presets available in Develop (built-in film looks)
create table looks (
  id text primary key,                        -- short slug, e.g. 'kodachrome', 'portra'
  name text not null,
  description text,
  is_builtin integer not null default 1,      -- 1 = built-in, 0 = user-created later
  default_strength real not null default 1.0,
  created_at integer not null default (unixepoch())
);

-- One row per captured or imported photo
create table photos (
  id text primary key,                        -- client-generated UUID
  uri text not null,                          -- file URI in app private dir (original)
  developed_uri text,                         -- file URI of processed version (null until developed)
  width integer not null,
  height integer not null,
  file_size integer not null,                 -- bytes, of original
  look_applied text references looks(id) on delete set null,
  grain real default 0,
  halation real default 0,
  light_leak real default 0,
  is_favorite integer not null default 0,     -- 0/1
  captured_at integer not null,               -- unix ms, device local time
  developed_at integer,                       -- unix ms, null if not yet developed
  created_at integer not null default (unixepoch()),
  updated_at integer not null default (unixepoch())
);

create index on photos (captured_at);
create index on photos (is_favorite);
create index on photos (look_applied);

-- Edit sessions: tracks each develop attempt so user can undo / revisit
create table edit_sessions (
  id text primary key,
  photo_id text not null references photos(id) on delete cascade,
  look_id text references looks(id) on delete set null,
  grain real default 0,
  halation real default 0,
  light_leak real default 0,
  saved_at integer not null default (unixepoch()),
  created_at integer not null default (unixepoch())
);

create index on edit_sessions (photo_id);

-- Settings (single-row key/value store for app preferences)
create table app_settings (
  key text primary key,
  value text not null,
  updated_at integer not null default (unixepoch())
);
