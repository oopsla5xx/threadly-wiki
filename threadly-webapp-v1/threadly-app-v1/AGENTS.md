# Threadly app — chỉ dẫn cho agent

App mobile Expo / React Native. Nguyên tắc chung, git và vòng đời task: [`AGENTS.md` ở root](../../AGENTS.md). Ngữ cảnh sản phẩm và trạng thái: [`memory/project-context.md`](../../memory/project-context.md), [`memory/status.md`](../../memory/status.md).

- Code ngoài route (component, hook, util) đặt trong `src/components/`, `src/features/`, `src/lib/`, không đặt trong `src/app/`.
- Tên tab giống web: Home, New thread, Message, Activity, Profile (`src/app/(tabs)/`).
- Storybook on-device: `yarn storybook`; story đặt cạnh component (`*.stories.tsx`).

This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use Yarn 1 for project commands and dependency installation.

```bash
yarn expo install <package>  # resolves SDK-compatible versions
yarn start                   # start the dev server
yarn lint                    # lint
yarn typecheck               # typecheck
yarn format:check            # check formatting
yarn test                    # run tests
yarn expo install --check    # check dependency versions
yarn expo install --fix      # fix incompatible package versions
```

Run `yarn lint`, `yarn typecheck`, `yarn format:check`, and `yarn test` before
declaring any task done. The repository pre-commit hook runs the same checks
when a commit includes changes under this app directory.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Follow the EAS CLI installation instructions before running these commands.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `yarn ios` or `yarn android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
