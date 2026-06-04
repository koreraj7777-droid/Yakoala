import React from 'react';
import { PostHogProvider as Provider } from 'posthog-react-native';

const API_KEY = process.env.EXPO_PUBLIC_POSTHOG_KEY;
const HOST = process.env.EXPO_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com';

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  if (!API_KEY) return <>{children}</>;
  return (
    <Provider
      apiKey={API_KEY}
      options={{ host: HOST, captureAppLifecycleEvents: true }}
      autocapture={{ captureScreens: true, captureTouches: true }}
    >
      {children}
    </Provider>
  );
}
