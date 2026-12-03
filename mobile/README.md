# Time Sight mobile app

The Expo (React Native) app for Time Sight. Setup, running on a phone and connecting to the server are covered in the [README at the repo root](../README.md).

## Commands

Run these from inside `mobile/`.

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npx expo start` | Start the dev server and show the QR code for Expo Go |
| `npx expo start -c` | Same, with the bundler cache cleared |
| `npx tsc --noEmit` | Type-check the project |
| `npm run lint` | Run the linter |

## Where things live

| Path | Contents |
| --- | --- |
| `src/app/` | Screens. Expo Router turns each file into a route. |
| `src/components/` | Shared pieces used by more than one screen. `ui/` holds the small building blocks. |
| `src/services/` | Data access: local storage, server calls, notifications. |
| `src/lib/` | Pure helpers for dates, pace, urgency and planning. |
| `theme/` | Color, spacing and type tokens, plus the theme context. |
| `assets/` | App icon and splash images. |
