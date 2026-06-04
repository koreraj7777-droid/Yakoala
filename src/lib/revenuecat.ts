import Purchases from 'react-native-purchases';
import { Platform } from 'react-native';

const IOS_KEY = process.env.EXPO_PUBLIC_RC_IOS_KEY;
const ANDROID_KEY = process.env.EXPO_PUBLIC_RC_ANDROID_KEY;

export function initRevenueCat(appUserId?: string) {
  const key = Platform.OS === 'ios' ? IOS_KEY : ANDROID_KEY;
  if (!key) return;
  Purchases.configure({ apiKey: key, appUserID: appUserId });
}

export { Purchases };
