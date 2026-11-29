# Signing the CyberShield APK

The APK is signed with a **debug key**. That is fine for sideloading, and it is
what makes `android/build.sh` work on a fresh clone with no secrets at all.

## What is committed, and what is not

| | |
|---|---|
| `build.sh` keystore step | committed — generates the key if it is missing |
| `version.properties` | committed — the versionCode/versionName source |
| `debug.keystore` | **not committed** (`.gitignore`), and should never be |
| Certificate fingerprint | printed by every build, record it in your release notes |

A keystore holds a private key. Committing one means anyone can sign an APK
that Android will accept as an update to yours. The debug keystore's *password*
being public (`android`) does not make the key itself safe to publish.

## Regenerate the keystore

`build.sh` does this automatically when `android/debug.keystore` is absent. To
do it by hand, from `android/`:

```bash
keytool -genkeypair -keystore debug.keystore \
  -storepass android -keypass android \
  -alias androiddebugkey \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=Android Debug,O=Android,C=US"
```

These are exactly the parameters `build.sh` uses, so a generated key behaves
like Android's own debug key: password `android`, alias `androiddebugkey`,
10,000-day validity, `CN=Android Debug`.

Check what a key will produce:

```bash
keytool -list -v -keystore debug.keystore -storepass android | grep SHA256
```

## The rule that matters for updates

Android identifies an app by **package name + signing certificate**, and only
accepts an update when:

1. the certificate is the same as the installed build's, and
2. `versionCode` is higher.

So:

- Rebuilding in the same checkout with the existing keystore → updates install
  over the old app, no uninstall needed.
- Rebuilding on a fresh clone (new key) → **different signer**. The install
  fails with `INSTALL_FAILED_UPDATE_INCOMPATIBLE` until the old app is
  uninstalled. Users lose their saved state.
- Bumping `versionCode` in `version.properties` → required for every build you
  distribute, otherwise Android treats it as a reinstall of the same version.

If you distribute builds to other people, **back up `android/debug.keystore`**
somewhere private. Losing it means the next release cannot update the previous
one.

## Using your own key instead

`build.sh` honours environment variables, so a private release key needs no
code change:

```bash
KEYSTORE=/secure/path/release.keystore \
KS_ALIAS=cybershield \
KS_PASS='…' \
bash android/build.sh
```

Keep that keystore and its password out of the repository and out of CI logs.
For Play distribution you would also replace `QUERY_ALL_PACKAGES` with a
declared, policy-compliant alternative — see the main README.

## Verifying a build

```bash
$ANDROID_SDK_ROOT/build-tools/35.0.0/apksigner verify --print-certs android/CyberShield.apk
$ANDROID_SDK_ROOT/build-tools/35.0.0/aapt2 dump badging android/CyberShield.apk | head -1
```

`build.sh` runs both checks itself and prints the version plus the certificate
SHA-256 at the end.
