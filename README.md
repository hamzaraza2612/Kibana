# StackLens

Mobile app (Expo / React Native) for opening your own Kibana: saved environments with encrypted passwords, automatic sign-in, Dashboards, Discover, Visualize, Dev Tools and alerts, app lock, 23 languages.

| Folder | What |
|---|---|
| `mobile/` | App source: `App.js`, `i18n.js`, `app.json`, icons |
| `scripts/prepare.sh` | Creates the Expo project in CI |
| `.github/workflows/android-build.yml` | Builds the Play Store `.aab` and a test `.apk` → Releases `android-N` |
| `.github/workflows/ios-build.yml` | Builds an unsigned iOS `.ipa` → Releases `ios-N` |
| `store/` | Play Store icon, feature graphic, screenshots and listing text |
| `PRIVACY.md` | Privacy policy |

## Play Store signing

Add these repository secrets (Settings → Secrets and variables → Actions):

- `STACKLENS_KEYSTORE_B64` – the upload keystore, base64-encoded
- `STACKLENS_KEYSTORE_PASSWORD`
- `STACKLENS_KEY_ALIAS`
- `STACKLENS_KEY_PASSWORD` (optional, defaults to the keystore password)

Without them the workflow still builds, but the `.aab` is named `NOT-FOR-PLAY`.

StackLens is not affiliated with Elasticsearch B.V. Kibana is a trademark of Elasticsearch B.V.
