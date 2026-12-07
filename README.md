# Powstania — Polska i Ukraina 1648–1944

Real-time strategy game about the major uprisings in Poland and Ukraine: 12 campaigns, 40 battles. Languages: Polish (default), English, Ukrainian.


## ⬇️ Pobierz / Завантажити / Download

| Platforma / Платформа | Plik / Файл |
|---|---|
| 🤖 Android | [Powstania.apk](https://github.com/kovalovkirill03-coder/powstania/releases/download/v1.0.0/Powstania.apk) |
| 🪟 Windows (instalator / інсталятор) | [Powstania.Setup.1.0.0.exe](https://github.com/kovalovkirill03-coder/powstania/releases/download/v1.0.0/Powstania.Setup.1.0.0.exe) |
| 🪟 Windows (portable, bez instalacji) | [Powstania.1.0.0.exe](https://github.com/kovalovkirill03-coder/powstania/releases/download/v1.0.0/Powstania.1.0.0.exe) |
| 🍎 macOS (Apple Silicon M1+) | [Powstania-1.0.0-arm64.dmg](https://github.com/kovalovkirill03-coder/powstania/releases/download/v1.0.0/Powstania-1.0.0-arm64.dmg) |
| 🐧 Linux | [AppImage](https://github.com/kovalovkirill03-coder/powstania/releases/download/v1.0.0/Powstania-1.0.0.AppImage) · [.deb](https://github.com/kovalovkirill03-coder/powstania/releases/download/v1.0.0/powstania_1.0.0_amd64.deb) |
| 📱 iPhone / iPad / przeglądarka | [https://kovalovkirill03-coder.github.io/powstania/web/](https://kovalovkirill03-coder.github.io/powstania/web/) |

Wszystkie pliki: [Releases](https://github.com/kovalovkirill03-coder/powstania/releases/latest).

**PL**
- **Android:** pobierz APK, otwórz go i zezwól na instalację z nieznanych źródeł.
- **Windows:** uruchom `.exe`; jeśli SmartScreen ostrzega — „Więcej informacji” → „Uruchom mimo to”.
- **macOS:** otwórz `.dmg`, przeciągnij do Aplikacji; za pierwszym razem kliknij prawym → „Otwórz”.
- **Linux:** `chmod +x Powstania-1.0.0.AppImage && ./Powstania-1.0.0.AppImage` albo `sudo apt install ./powstania_1.0.0_amd64.deb`.
- **iPhone:** otwórz link w Safari → „Udostępnij” → „Do ekranu początkowego”. Gra działa też offline.

**UA**
- **Android:** завантаж APK, відкрий і дозволь встановлення з невідомих джерел.
- **Windows:** запусти `.exe`; якщо SmartScreen попереджає — «Докладніше» → «Все одно запустити».
- **macOS:** відкрий `.dmg`, перетягни в «Програми»; першого разу — правий клік → «Відкрити».
- **Linux:** див. команди вище.
- **iPhone:** відкрий посилання в Safari → «Поширити» → «На початковий екран». Гра працює й офлайн.

**EN**
- **Android:** download the APK, open it, allow installing from unknown sources.
- **Windows:** run the `.exe`; if SmartScreen warns — "More info" → "Run anyway".
- **macOS:** open the `.dmg`, drag to Applications; first launch: right-click → "Open".
- **iPhone:** open the link in Safari → Share → "Add to Home Screen". Works offline.

## Dla programistów / For developers

- `web/` — the game itself (HTML/JS, no build step). Works as a PWA (iPhone: Safari → Share → Add to Home Screen).
- `android/` — WebView wrapper. `tools/build_android.sh` builds `~/Powstania.apk`.
- `desktop/` — Electron wrapper (Windows / macOS / Linux). `npm install && npm start`.
- `.github/workflows/build.yml` — builds all platforms; push a `v*` tag to publish a release.
