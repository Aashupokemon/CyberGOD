#!/usr/bin/env bash
# Builds a signed, installable CyberShield APK without Gradle.
#
#   ./build.sh
#
# Requires: Android SDK (build-tools 35.0.0 + platforms/android-35) and a JDK.
# On this machine the JDK ships with Android Studio; override with JAVA_HOME.
#
# Pipeline: javac -> d8 -> aapt2 link -> add classes.dex -> zipalign -> apksigner
set -euo pipefail
cd "$(dirname "$0")"

SDK="${ANDROID_SDK_ROOT:-${ANDROID_HOME:-C:/Users/AYUSH/AppData/Local/Android/Sdk}}"
BT="${BUILD_TOOLS:-$SDK/build-tools/35.0.0}"
PLATFORM="${PLATFORM_DIR:-$SDK/platforms/android-35}"
JAVA_HOME="${JAVA_HOME:-C:/Program Files/Android/Android Studio/jbr}"
export JAVA_HOME

JAVAC="$JAVA_HOME/bin/javac.exe"
JAR="$JAVA_HOME/bin/jar.exe"
KEYTOOL="$JAVA_HOME/bin/keytool.exe"
ANDROID_JAR="$PLATFORM/android.jar"

OUT=build
APK="CyberShield.apk"

# --- version (single source of truth) --------------------------------------
VERSION_FILE="${VERSION_FILE:-version.properties}"
[ -f "$VERSION_FILE" ] || { echo "Missing $VERSION_FILE (versionCode/versionName)" >&2; exit 1; }
VERSION_CODE=$(sed -n 's/^versionCode=//p' "$VERSION_FILE" | tr -d '\r[:space:]')
VERSION_NAME=$(sed -n 's/^versionName=//p' "$VERSION_FILE" | tr -d '\r[:space:]')
case "$VERSION_CODE" in
  ''|*[!0-9]*) echo "versionCode in $VERSION_FILE must be a positive integer, got: '$VERSION_CODE'" >&2; exit 1 ;;
esac
[ -n "$VERSION_NAME" ] || { echo "versionName missing in $VERSION_FILE" >&2; exit 1; }

# --- signing (keystore is never committed; see SIGNING.md) -----------------
KEYSTORE="${KEYSTORE:-debug.keystore}"
KS_ALIAS="${KS_ALIAS:-androiddebugkey}"
KS_PASS="${KS_PASS:-android}"

echo "CyberShield $VERSION_NAME (versionCode $VERSION_CODE)"

for tool in "$JAVAC" "$ANDROID_JAR" "$BT/aapt2.exe" "$BT/d8.bat" "$BT/zipalign.exe" "$BT/apksigner.bat"; do
  [ -e "$tool" ] || { echo "Missing build tool: $tool" >&2; exit 1; }
done

rm -rf "$OUT"
mkdir -p "$OUT/classes" "$OUT/dex" "$OUT/assets"

echo "== 1/6 bundle web assets =="
# Keep assets flat: aapt2 on Windows writes subdirectory separators as '\\',
# which Android's asset manager cannot open. Flat files stay portable.
cp ../index.html ../styles.css ../data.js ../i18n.js ../i18n-content.js ../qr.js ../app.js "$OUT/assets/"
# PWA files ship too, so the manifest link resolves inside the WebView. The
# service worker never registers over file:// (app.js skips it).
cp ../manifest.json ../sw.js ../icon-192.png ../icon-512.png ../icon-maskable-512.png "$OUT/assets/"
# Fonts are vendored, so the APK must carry them too. Flatten fonts/ into the
# asset root and drop the "fonts/" prefix from url() so fonts.css resolves
# next to the woff2 files inside the APK (same paths as the website, minus dir).
cp ../fonts/*.woff2 "$OUT/assets/"
sed 's|url(fonts/|url(|g' ../fonts.css > "$OUT/assets/fonts.css"

echo "== 2/6 compile java =="
"$JAVAC" --release 11 -Xlint:-options \
  -classpath "$ANDROID_JAR" \
  -d "$OUT/classes" \
  src/com/cybershield/app/*.java

echo "== 3/6 dex =="
find "$OUT/classes" -name '*.class' > "$OUT/classes.txt"
# shellcheck disable=SC2046
"$BT/d8.bat" --min-api 24 --lib "$ANDROID_JAR" --output "$OUT/dex" $(cat "$OUT/classes.txt")
[ -f "$OUT/dex/classes.dex" ] || { echo "d8 produced no classes.dex" >&2; exit 1; }

echo "== 4/6 link resources =="
"$BT/aapt2.exe" compile --dir res -o "$OUT/res.zip"
"$BT/aapt2.exe" link \
  -o "$OUT/base.apk" \
  -I "$ANDROID_JAR" \
  --manifest AndroidManifest.xml \
  -A "$OUT/assets" \
  --min-sdk-version 24 \
  --target-sdk-version 35 \
  --version-code "$VERSION_CODE" \
  --version-name "$VERSION_NAME" \
  --auto-add-overlay \
  "$OUT/res.zip"

echo "== 5/6 add dex, align =="
"$JAR" --update --file "$OUT/base.apk" -C "$OUT/dex" classes.dex
"$BT/zipalign.exe" -f -p 4 "$OUT/base.apk" "$OUT/aligned.apk"

echo "== 6/6 sign =="
if [ ! -f "$KEYSTORE" ]; then
  echo "   no keystore at $KEYSTORE — generating a fresh debug key (see SIGNING.md)"
  "$KEYTOOL" -genkeypair -keystore "$KEYSTORE" \
    -storepass "$KS_PASS" -keypass "$KS_PASS" -alias "$KS_ALIAS" \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Android Debug,O=Android,C=US"
  echo "   NOTE: a new key means this build cannot update an app signed with an older key."
fi

export JAVA_HOME
"$BT/apksigner.bat" sign \
  --ks "$KEYSTORE" \
  --ks-pass pass:"$KS_PASS" \
  --key-pass pass:"$KS_PASS" \
  --ks-key-alias "$KS_ALIAS" \
  --out "$APK" \
  "$OUT/aligned.apk"

"$BT/apksigner.bat" verify --print-certs "$APK"
"$BT/aapt2.exe" dump badging "$APK" | sed -n '1p'
echo
echo "Built: $(pwd)/$APK  ($(du -h "$APK" | cut -f1))  v$VERSION_NAME / code $VERSION_CODE"
echo "SHA-256: $(sha256sum "$APK" | cut -d' ' -f1)"
