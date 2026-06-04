# Backend Setup — Yakoala

End-to-end install of the stack described in `installation.md`.

## 1. Install missing packages

```bash
cd yakoala

# Polyfill required by @supabase/supabase-js on React Native
npx expo install react-native-url-polyfill

# Used by existing UI screens (welcome.tsx, sign-in.tsx)
npx expo install expo-linear-gradient @expo/vector-icons
npm install @expo-google-fonts/nunito-sans

# Push (FCM via Expo)
npx expo install expo-notifications expo-device

# Optional — voice loop (Gemini Live mic capture)
npx expo install expo-av

# Optional — Firebase App Check (uncomment when ready to enforce)
# npx expo install @react-native-firebase/app @react-native-firebase/app-check
```

## 2. Supabase project

```bash
# Global CLI
npm install -g supabase

# Link to your hosted project
supabase login
supabase link --project-ref <YOUR-REF>

# Push schema + RLS
supabase db push
```

## 3. Edge function secrets

```bash
supabase secrets set GEMINI_API_KEY=your_key_here
supabase secrets set APP_CHECK_REQUIRED=false   # flip to true after wiring App Check
# Optional:
supabase secrets set FIREBASE_PROJECT_ID=...
supabase secrets set FIREBASE_WEB_API_KEY=...
```

## 4. Deploy edge functions

```bash
supabase functions deploy grammar-check
supabase functions deploy gemini-chat
```

## 5. App env

```bash
cp .env.example .env
# Fill EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_ANON_KEY, etc.
```

## 6. Run

```bash
npm install
npx expo start
```

## File map

| Layer | File |
|---|---|
| Supabase client | `src/lib/supabase.ts` |
| Auth provider | `src/providers/AuthProvider.tsx` |
| TanStack | `src/lib/queryClient.ts` |
| i18n | `src/lib/i18n.ts`, `src/locales/*.json` |
| Sentry | `src/lib/sentry.ts` |
| PostHog | `src/lib/posthog.tsx` |
| RevenueCat | `src/lib/revenuecat.ts` |
| Push | `src/lib/push.ts` |
| App Check | `src/lib/appCheck.ts` |
| Edge fn calls | `src/lib/edge.ts` |
| Zustand | `src/store/useAppStore.ts` |
| Edge: grammar | `supabase/functions/grammar-check/index.ts` |
| Edge: chat | `supabase/functions/gemini-chat/index.ts` |
| Edge shared | `supabase/functions/_shared/{cors,auth,rate-limit}.ts` |
| DB schema + RLS | `supabase/migrations/20260603000000_init.sql` |

## What's wired

- ✅ Supabase auth (email/password + Apple/Google OAuth) in `app/sign-in.tsx`
- ✅ Token storage via `expo-secure-store`
- ✅ Edge functions verify JWT + optional App Check + per-user rate limit (60/min grammar, 30/min chat)
- ✅ RLS default-deny on every table with `auth.uid()` policies
- ✅ Auto profile creation on signup via trigger
- ✅ Grammar check screen → edge fn → Gemini Flash-Lite
- ✅ Sentry init wrapping root layout
- ✅ PostHog provider in root layout
- ✅ RevenueCat configure on app start
- ✅ i18n loaded with English + Spanish

## What's stubbed (intentional)

- 🔲 **Gemini Live voice loop** — `app/lesson.tsx` (voice screen) renders a placeholder. Real impl needs `expo-av` mic capture + WebSocket proxy through `gemini-chat` (currently HTTP-only).
- 🔲 **Push registration** — helper `src/lib/push.ts` ready; call `registerForPushNotifications()` after sign-in once `expo-notifications` is installed.
- 🔲 **App Check** — helper `src/lib/appCheck.ts` returns null until `@react-native-firebase/app-check` is installed.
