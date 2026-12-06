# Musync

Musync is a social app for musicians. You can share posts tagged with music genres, follow people and bands, publish band releases, and get a **For You** feed and musician suggestions based on your favorite genres and instruments.

Built with **Expo (React Native)**, expo-router and React Query. The backend is [musync-api](https://github.com/matifleman/musync-api).

---

## Requirements

- **The API running.** Follow the [musync-api quick start](https://github.com/matifleman/musync-api#readme); it only needs Docker.
- **[Node.js](https://nodejs.org/) 20 LTS or newer** (includes `npm`).
- **A phone with [Expo Go](https://expo.dev/go)** (Android or iOS), connected to the **same Wi-Fi network** as your computer.

## Quick start

### 1. Install the dependencies

```bash
git clone https://github.com/matifleman/musync.git
cd musync
npm install
```

### 2. Point the app at the API

The phone reaches the API over your local network, so it needs your **computer's local IP address** (not `localhost`, which on the phone means the phone itself).

| OS | How to find the IP | Look for |
|---|---|---|
| Windows | `ipconfig` | "IPv4 Address" of your Wi-Fi adapter, e.g. `192.168.0.10` |
| macOS | `ipconfig getifaddr en0` | e.g. `192.168.0.10` |
| Linux | `hostname -I` | the first address |

Copy the example env file and put that IP in both URLs:

```bash
cp .env.example .env        # Windows (cmd): copy .env.example .env
```

```env
EXPO_PUBLIC_API_URL=http://192.168.0.10:5000/api
EXPO_PUBLIC_SERVER_URL=http://192.168.0.10:5000
```

To check it before opening the app, browse to `http://<your-ip>:5000` **from the phone**: the Swagger page should load.

### 3. Run the app

```bash
npm start
```

Scan the QR code shown in the terminal: with the **Expo Go** app on Android, or with the **Camera** app on iOS. Create an account and you're in.

> If you edit `.env` later, restart with `npx expo start -c` so the new values are picked up.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `Network request failed` when signing in or signing up | The phone can't reach the API. Check the IP in `.env`, that both devices are on the same Wi-Fi, and that `http://<your-ip>:5000` opens in the phone's browser. On Windows, allow port 5000 through the firewall (or allow Docker Desktop when Windows asks). |
| The QR code doesn't load the app | The phone and the computer must be on the same network. As a fallback, run `npx expo start --tunnel`. |
| Changes in `.env` aren't applied | Restart with `npx expo start -c`. |
| `429 Too Many Requests` when logging in | Sign-in is limited to 5 attempts per minute. Wait a minute. |
| Running the API inside WSL2 | Enable [mirrored networking](https://learn.microsoft.com/windows/wsl/networking#mirrored-mode-networking) so the phone can reach it at the Windows IP, or run the API with Docker Desktop on Windows. |

### Other targets

| Target | `EXPO_PUBLIC_*` host | Command |
|---|---|---|
| Physical phone (Expo Go) | your computer's local IP | `npm start` |
| Android emulator | `10.0.2.2` | `npm run android` |
| iOS simulator (macOS) | `localhost` | `npm run ios` |
| Web browser | `localhost` | `npm run web` |

---

## Development

| Command | What it does |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run lint` | Lint with ESLint (`eslint-config-expo`) |
| `npx tsc --noEmit` | Type-check |
| `npm run gen:types` | Regenerate `types/api.d.ts` from the API's OpenAPI spec (the API must be running on `localhost:5000`) |

Run `npm run gen:types` after any API contract change, and derive the hand-written types in `types/` from the generated ones.

## Authors
### Pablo Lamela
### Matias Fleman
