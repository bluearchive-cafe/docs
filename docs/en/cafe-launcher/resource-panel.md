# Resource Panel <span id="资源面板"></span> {#resource-panel}

The Resource Panel reads and saves the three Chinese localization resource toggles for a **localization UID** on the BlueArchive.Cafe server. Open it via the clipboard icon to the left of the Settings gear in the top-right title bar.

![Resource Panel (Chinese UI)](../../assets/screenshots/resource-panel.webp)

> [!IMPORTANT]
> The Resource Panel requires the **Cafe download source**. If you are on the Official source, the panel prompts you to switch; after switching, run a [Repair](/en/cafe-launcher/operations#repair) so local files match the Cafe manifest.

## Localization UID <span id="uid"></span> {#uid}

This uses your **8-uppercase-letter localization UID** (e.g. `ABCDEFGH`), which is **not** the numeric player UID on your in-game profile.

| Source | How it works |
| --- | --- |
| Auto-detect (default) | Reads the `bluearchive.cafe` `uid` field from the local game Cookie Library (`%USERPROFILE%\AppData\LocalLow\YostarJP\BlueArchive\Cookies\Library` on Windows, or inside the selected Prefix on Linux) |
| Custom | Enter an 8-letter UID manually and save it to manage that specific UID (useful when managing multiple clients or devices) |

If auto-detect finds nothing, launch the game once on the **Cafe download source** up to the title screen so the server issues a UID, then return and click **Refresh**. Cookie files are read locally only and are never uploaded.

## Resource categories and status <span id="资源类别"></span> {#resource-categories}

| Category | Contents |
| --- | --- |
| Game text | Chinese story, UI, item, and skill text (~200 MB switch download) |
| Main story voices | Chinese main-story dubbing (~1.5 GB additional download) |
| Images & videos | Localized illustrations, icons, and videos (~1–2 GB switch download) |

Each category has its own checkbox and shows version alignment between official and localized resources:

- **Ready**: Localization matches the current game version and takes effect immediately.
- **Maintenance Pending**: Localization has not yet caught up with the latest official version. You can pre-check it, but it applies only after adaptation finishes; if downloads stall in this state, temporarily uncheck and save.

## Saving and applying <span id="保存与生效"></span> {#save-and-apply}

Checking boxes does **not** send requests immediately; changes are saved as a batch:

1. Confirm the **Current UID** at the top is the client you want to configure.
2. Check or uncheck the three categories.
3. Click **Save Settings** and wait for the confirmation message (settings saved, restart to apply).
4. **Restart the game** and let resources re-download. Unchecking a category and saving reverts that category to original Japanese resources.

Saving requires internet access and updates server-side preferences for that UID only—it does not directly rewrite files on disk. With unsaved changes, closing the panel (or pressing Esc), refreshing, or switching UID source prompts to confirm discarding them.

Changing or clearing your locally saved UID does not delete the previous UID's server-side preferences; see the [Privacy Policy](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md).
