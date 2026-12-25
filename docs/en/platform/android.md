# Android Installation <span id="android-平台安装文档"></span> {#android-installation}

Works on Android phones, tablets, and emulators. For x86 emulators without ARM translation, prefer an emulator with ARM support or a physical device.

## Installation <span id="一、安装说明"></span> {#installation}

### 1. Manual installation (recommended) <span id="_1-手动安装"></span> {#manual-installation}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://download.bluearchive.cafe/android/latest">Download Android APK</a>
  <a class="doc-btn alt" href="https://bluearchive.cafe/download/">Official download page</a>
</div>

1. Download and install the APK. When new versions release, install the new APK **over your existing localization build** without uninstalling it.
2. On first sign-in, localization is disabled by default—enable features in the [control panel](/en/guide/).

> [!WARNING]
> **The localization build and official client share the same package name but use different signatures.** You must uninstall the official client before installing the localization APK, or installation will fail with a signature conflict.

> [!TIP]
> Before uninstalling the official app, back up `TableBundles`, `MediaPatch`, and `AssetBundles` inside `Android/data/com.YostarJP.BlueArchive/files/` and restore them after installing the localization build to avoid re-downloading several GB of data.

### 2. Fallback: manual text resource pack <span id="_2-备用方案"></span> {#fallback-method}

Only for temporary emergencies when you cannot uninstall the official client.

1. Download the latest `TableBundles.zip` from [GitHub Releases](https://github.com/bluearchive-cafe/bluearchive-cafe/releases).
2. Extract its contents into `Android/data/com.YostarJP.BlueArchive/files/TableBundles/` and restart the game.

> [!WARNING]
> This fallback provides **translated text only, with broken fonts**. Translated notices, Chinese story voices, localized images/videos, the control panel, and login acceleration are unavailable, and text does not auto-update after game updates. Some accelerators such as [Kuyo](https://kuyo.cc) include the same text localization.

### About the Android installer (beta) <span id="android-installer-beta"></span> {#android-installer-beta}

A test `Cafe.Launcher.Android` (APKS installer) is in beta and hidden by default on the official download page. Test builds are available on [its GitHub Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Android/releases), but most users should use the direct APK above.

## FAQ <span id="二、常见问题"></span> {#faq}

### The client cannot be installed <span id="_1-无法安装客户端"></span> {#the-client-cannot-be-installed}

Almost always caused by the official client still being installed. Uninstall the official client first. If you see a parse error, re-download the APK completely.

### “Use of unauthorized apps” appears and the game closes <span id="_2-启动后弹窗提示-use-of-unauthorized-apps-并闪退"></span> {#use-of-unauthorized-apps-appears-and-the-game-closes}

The game detected a modified environment: root access, active modules/injection tools, suspicious utility apps, or a re-signed APK. Remove suspicious apps, disable or hide root modules (restoring a clean environment), or reinstall the unmodified APK from our official link. Toggling the system's "installed app list" permission for the game may also help.
