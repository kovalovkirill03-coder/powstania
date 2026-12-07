#!/bin/sh
# Copies web/ into the Android assets and builds a signed release APK -> ~/Powstania.apk
set -e
R=$(cd "$(dirname "$0")/.." && pwd)
rm -rf "$R/android/app/src/main/assets"; mkdir -p "$R/android/app/src/main/assets"
cp -r "$R/web/." "$R/android/app/src/main/assets/"
rm -f "$R/android/app/src/main/assets/sw.js"
cd "$R/android"
export JAVA_HOME="$HOME/.jdks/jbr-21.0.11"
G=$(echo "$HOME"/.gradle/wrapper/dists/gradle-8.7-bin/*/gradle-8.7/bin/gradle)
"$G" --offline -q assembleRelease
cp app/build/outputs/apk/release/app-release.apk "$HOME/Powstania.apk"
echo "APK: $HOME/Powstania.apk"
