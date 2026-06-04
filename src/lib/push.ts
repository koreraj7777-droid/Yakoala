import { Platform } from 'react-native';
import * as Device from 'expo-device';
import { supabase } from '@/lib/supabase';

/**
 * Push notification registration.
 *
 * Requires `expo-notifications` (install before enabling):
 *   npx expo install expo-notifications
 *
 * On Android, FCM credentials are configured via EAS:
 *   eas credentials
 */
export async function registerForPushNotifications(): Promise<string | null> {
  if (!Device.isDevice) return null;
  try {
    const Notifications = await import('expo-notifications');
    const { status: existing } = await Notifications.getPermissionsAsync();
    let status = existing;
    if (existing !== 'granted') {
      const req = await Notifications.requestPermissionsAsync();
      status = req.status;
    }
    if (status !== 'granted') return null;

    const projectId = process.env.EXPO_PUBLIC_EAS_PROJECT_ID;
    const token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;

    const { data: userData } = await supabase.auth.getUser();
    if (userData.user) {
      await supabase.from('push_tokens').upsert(
        {
          user_id: userData.user.id,
          token,
          platform: Platform.OS as 'ios' | 'android' | 'web',
        },
        { onConflict: 'token' },
      );
    }
    return token;
  } catch (err) {
    console.warn('push registration failed', err);
    return null;
  }
}
