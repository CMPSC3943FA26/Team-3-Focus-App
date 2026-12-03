import Constants, { ExecutionEnvironment } from 'expo-constants';

export type AlarmSound = { file: string; label: string };

// to add a sound put the .wav in assets/sounds, add it here and to the expo-notifications sounds list in app.json
export const ALARM_SOUNDS: AlarmSound[] = [
  { file: 'gentle_reminder.wav', label: 'Soft' },
  { file: 'reminder_nudge.wav', label: 'Nudge' },
  { file: 'important_reminder.wav', label: 'Important' },
  { file: 'spoken_reminder.wav', label: 'Spoken' },
];

export const DEFAULT_SOUND = 'default';

export function knownSound(file: string | null | undefined): string | null {
  if (!file) return null;
  return ALARM_SOUNDS.some((sound) => sound.file === file) ? file : null;
}

// expo go has no custom sound files, it logs an error and plays the default anyway
export const customSoundsSupported = Constants.executionEnvironment !== ExecutionEnvironment.StoreClient;

export function playableSound(file: string | null | undefined): string | null {
  return customSoundsSupported ? knownSound(file) : null;
}
