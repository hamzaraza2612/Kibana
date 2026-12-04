#!/usr/bin/env bash
# Creates a fresh Expo project in ./build-app and copies StackLens sources into it.
# Usage: scripts/prepare.sh <build-number>
set -euo pipefail
BUILD_NUMBER="${1:-1}"

npx --yes create-expo-app@latest build-app --template blank
cd build-app
npx expo install react-native-webview @react-native-async-storage/async-storage \
  react-native-safe-area-context expo-secure-store expo-build-properties \
  expo-local-authentication expo-localization expo-splash-screen expo-constants

rm -f App.tsx App.ts
cp ../mobile/App.js ../mobile/i18n.js ./
mkdir -p assets
cp ../mobile/assets/* ./assets/
cp ../mobile/app.json ./app.json

# version numbers from the CI run
node -e "
const fs=require('fs');const p='app.json';const j=JSON.parse(fs.readFileSync(p));
j.expo.android.versionCode=Number(process.argv[1]);
j.expo.ios.buildNumber=String(process.argv[1]);
fs.writeFileSync(p,JSON.stringify(j,null,2));
" "$BUILD_NUMBER"

# translation sanity check
cp i18n.js /tmp/i18n.mjs
node -e "import('/tmp/i18n.mjs').then(m=>{const b=m.checkTranslations();if(b.length){console.error('Missing translations',b);process.exit(1)}console.log('translations ok')})"

cat package.json
