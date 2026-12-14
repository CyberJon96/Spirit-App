# Spirit-App

An early public Expo prototype for meditation, fasting, and a simulated AI Sage chat. The chat returns local sample text; this repository has no AI backend, account system, or saved user data.

## Run locally

Use a supported Node.js release (Node 24.3+ or 22.13+ for Expo SDK 58). Odd-numbered Node releases such as 25 are not supported by Expo.

```sh
npm ci
npm run dev
```

Check the code and generate JavaScript bundles with:

```sh
npx tsc --noEmit
npm run build:web
npx expo export --platform all
```

If a real AI service is added later, send requests through a backend that keeps its API key private. Values named `EXPO_PUBLIC_*` are included in client bundles and cannot hold secrets.
