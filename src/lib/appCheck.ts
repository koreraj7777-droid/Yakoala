/**
 * Firebase App Check token retrieval.
 *
 * Native Firebase App Check requires `@react-native-firebase/app-check` (or
 * the Expo config plugin). Until installed, this returns null and the Edge
 * Function will reject when APP_CHECK_REQUIRED=true.
 *
 * Install (when ready):
 *   npx expo install @react-native-firebase/app
 *   npx expo install @react-native-firebase/app-check
 */
export async function getAppCheckToken(): Promise<string | null> {
  try {
    // @ts-ignore — optional dep
    const appCheck = await import('@react-native-firebase/app-check').catch(() => null);
    if (!appCheck) return null;
    const token = await appCheck.default().getToken();
    return token.token ?? null;
  } catch {
    return null;
  }
}
