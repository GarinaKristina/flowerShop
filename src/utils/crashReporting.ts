import { getCrashlytics, log, recordError, setUserId } from '@react-native-firebase/crashlytics';

export function reportError(error: unknown, context?: string): void {
  const normalized = error instanceof Error ? error : new Error(String(error));

  if (__DEV__) {
    console.error(context ?? 'Caught error', normalized);
  }

  const crashlytics = getCrashlytics();

  if (context) {
    log(crashlytics, context);
  }

  recordError(crashlytics, normalized);
}

export function setCrashReportingUser(uid: string | null): void {
  setUserId(getCrashlytics(), uid ?? '').catch(error => {
    if (__DEV__) {
      console.warn('Crashlytics: could not set the user id', error);
    }
  });
}
