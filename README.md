# Powstania — Polska i Ukraina 1648–1944

Real-time strategy game about the major uprisings in Poland and Ukraine: 12 campaigns, 40 battles. Languages: Polish (default), English, Ukrainian.

- `web/` — the game itself (HTML/JS, no build step). Works as a PWA (iPhone: Safari → Share → Add to Home Screen).
- `android/` — WebView wrapper. `tools/build_android.sh` builds `~/Powstania.apk`.
- `desktop/` — Electron wrapper (Windows / macOS / Linux). `npm install && npm start`.
- `.github/workflows/build.yml` — builds all platforms; push a `v*` tag to publish a release.
