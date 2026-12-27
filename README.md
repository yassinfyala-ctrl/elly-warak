# Elly Warak — اللي وراك

Offline-first personal mission-control Progressive Web App built around the **10:00 AM daily accountability cycle**.

> *"Time is running. What is still behind you?"*

## Features Implemented

- **Arabic (RTL) & English (LTR):** First-launch language picker, complete UI/dialog/date translations, persistent preference, self-hosted fonts (`IBM Plex Sans`, `IBM Plex Sans Arabic`, `JetBrains Mono`) for full offline use. Language changes never delete or modify data.
- **10:00 AM Daily Cycle Engine:** Real timestamp boundaries (never midnight-to-midnight, never a naive decrementing counter), calendar-day DST-safe math, chronological missed-cycle recovery, duplicate-cycle prevention, and timezone change detection.
- **Hourglass Dashboard:** Animated falling sand synced to elapsed cycle fraction, live `HH:MM:SS` countdown, configurable urgency states (`CALM`, `WARNING`, `CRITICAL`), optional Web Audio chime & vibration cues, dark & light themes.
- **Hierarchical Tasks:** `Title` → `Subtask` management with quick add, edit, delete with confirmation, drag-and-drop & button reordering, expand/collapse, completion sync/reopen, progress bars, and lineage preservation.
- **Check-In Reminders & Immutable Delay Log:** Preset (1h, 2h, 3h, 4h) and custom minute intervals, quiet hours, sound/vibration toggles, Notification API + Service Worker click deep-link to `/check-in`, 6 quick delay reasons + optional note, and append-only chronological history.
- **Mandatory Post-Mortem Review:** Every unfinished item requires an explicit `DROP`, `MOVE TO NEXT CYCLE`, or `SPLIT INTO SMALLER SUBTASKS` decision. Drafts save automatically for interrupted recovery. Includes **"Simulate 10 AM Cutoff"** using the real Post-Mortem engine tagged clearly as `TEST`.
- **Immutable Cycle Archive:** Frozen cycle snapshots preserve tasks, check-ins, delay reasons, notes, decisions, timeline events, and completion stats even if moved tasks are edited later. Simulated events are clearly tagged and toggleable.
- **Local Database & Backup:** IndexedDB via Dexie.js with transactional writes, schema versioning, validated JSON export/import with SHA-256 checksum integrity check, pre-restore backup button, and confirmed data wipe.
- **PWA & Offline Support:** Valid Web App Manifest, PNG/SVG/maskable icons, custom Workbox (`injectManifest`) Service Worker precaching 109 assets including fonts and offline fallback, and non-destructive update prompts.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start local dev server (http://localhost:5173)
npm run typecheck    # Strict TypeScript check
npm run build        # Production build + Service Worker generation (dist/)
npm run preview      # Preview production build (http://localhost:4173)
npm run test         # Run unit & IndexedDB integration tests (Vitest)
npm run test:e2e     # Run Desktop Chrome & Android Pixel 7 E2E tests (Playwright)
```

## Installing as a PWA

PWAs require HTTPS in production (or `localhost` during local testing).

- **Desktop (Chrome / Edge / Brave):** Serve the built app (`npm run preview`) or deploy `dist/` over HTTPS, open the site, and click the install icon in the address bar (or **Settings → Install App**).
- **Android (Chrome):** Open the deployed HTTPS URL, tap the menu (`⋮`), and choose **Install app** / **Add to Home screen**.
- **iOS (Safari 16.4+):** Open the URL in Safari, tap **Share**, and choose **Add to Home Screen**.

## Browser & Offline Limitations

- **100% Offline:** Dashboard, hourglass, tasks, check-ins, Post-Mortem, archive, language/theme switching, and JSON export/import.
- **Requires Internet:** Initial app load and downloading future updates.
- **Browser / OS Dependent:** Hourly reminders work reliably while the app is open or in a background tab. Browsers do **not** guarantee exact hourly notifications when completely closed without a Web Push backend server. Periodic Background Sync is Chrome/Android-only and OS-throttled. Vibration depends on device/browser support.

## Verified Test Results

- `npm run typecheck`: 0 errors
- `npm run build`: succeeded (`dist/sw.js`, 109 precached entries)
- `npm run test`: 5 test files, **18 passed** (Vitest + `fake-indexeddb`)
- `npm run test:e2e`: **2 passed** (`desktop-chrome` & `android-phone` Pixel 7, including Service Worker offline reload and Web App Manifest checks)
