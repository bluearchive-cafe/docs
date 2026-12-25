# Localization FAQ <span id="常见问题"></span> {#localization-faq}

This page covers issues with the **localization client and game resources**. For launcher downloads, startup, or update errors with Cafe Launcher, see the [Cafe Launcher FAQ](/en/cafe-launcher/faq).

## Risk <span id="风险问题"></span> {#risk}

### Can using the localization result in an account ban? <span id="使用汉化会导致封号吗"></span> {#can-using-the-localization-result-in-an-account-ban}

There are no known cases of accounts banned specifically for using this project's localization, but this is not a guarantee. Use it at your own discretion. **[The project accepts no liability for losses arising from using or being unable to use it](https://github.com/bluearchive-cafe/bluearchive-cafe?tab=AGPL-3.0-1-ov-file)**.

## Usage <span id="使用问题"></span> {#usage}

### Localization is not applied on first launch <span id="初次使用汉化没有生效"></span> {#localization-is-not-applied-on-first-launch}

All localization toggles are off by default. Enable them in the [in-game control panel](/en/guide/#in-game-control-panel), [browser control panel](/en/guide/#browser-control-panel), or Cafe Launcher's [Resource Panel](/en/cafe-launcher/resource-panel), save, and **restart the game** to download the selected resources.

### The game asks for the latest client <span id="需下载最新版本客户端"></span> {#the-game-asks-for-the-latest-client}

Your client is behind the official version. Download the latest package from the [official download page](https://bluearchive.cafe/download/) and install over your existing localization client, or click **Update Game** in Cafe Launcher.

### How do I revert to Japanese? <span id="如何关闭汉化恢复原语言"></span> {#how-to-disable-localization}

Uncheck the resource categories in the control panel and save, then restart the game. The client will download and switch back to original Japanese resources. You can also disable individual categories only.

## Downloads <span id="下载问题"></span> {#downloads}

### Downloaded game resources are repeatedly reported as corrupt <span id="下载游戏资源反复损坏"></span> {#downloaded-game-resources-are-repeatedly-reported-as-corrupt}

Check your connection (switching network/proxy if needed) and restart the game a few times. If corruption keeps recurring:

1. Close the game completely.
2. Delete `catalog_Remote.hash` in the game resource root, plus the `Catalog` subdirectories inside `TableBundles`, `AssetBundles`, and `MediaPatch`.
3. Restart the game so it downloads fresh catalog indexes (or run **Repair** in Cafe Launcher).

> [!TIP]
> Typical game resource directories:
> - Android: `Android/data/com.YostarJP.BlueArchive/files/`
> - Windows: `BlueArchive_JP/BlueArchive_Data/StreamingAssets/`
> - macOS (PlayCover): `~/Library/Containers/ブルアカ/Data/Documents/` (or the Documents folder of the app's container)

### Loading gets stuck after replacing resources <span id="替换资源之后卡在加载"></span> {#loading-gets-stuck-after-replacing-resources}

Local resource catalogs are out of sync with the downloaded files—especially after applying the fallback resource archive manually. Close the game, delete `catalog_Remote.hash` and the three `Catalog` subdirectories as described above, and restart. If the hang only occurs with Images/Videos or Text enabled, disable that category in the control panel temporarily.

## Other errors <span id="异常问题"></span> {#other-errors}

### Images appear as upside-down notices <span id="图像显示为颠倒的公告"></span> {#images-appear-as-upside-down-notices}

A classic symptom of mismatched image bundles. On the title screen tap `菜单` (bottom-left) → `检查游戏资源完整性` (Check Game Resource Integrity), or run **Repair** in Cafe Launcher, then restart. You can also disable **Images and videos** in the control panel to work around it.

### The game freezes or crashes when changing scenes <span id="切换场景时卡住或闪退"></span> {#the-game-freezes-or-crashes-when-changing-scenes}

Run **Check Game Resource Integrity** from `菜单` on the title screen, or disable **Images and videos** in the control panel and restart. If crashes continue with images disabled, try disabling **Translated text** temporarily to isolate the cause.
