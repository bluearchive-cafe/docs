# Resource Panel <span id="资源面板"></span> {#resource-panel}

The Resource Panel reads and saves server-side Chinese-localized resource preferences on BlueArchive.Cafe for a localization UID. Open it using the clipboard icon to the left of the Settings gear in the title bar.

![Resource Panel (Chinese interface)](../../assets/screenshots/resource-panel.webp)

*Note: Shared screenshots show the Chinese interface and may come from earlier versions.*

> [!IMPORTANT]
> The Resource Panel requires the **Cafe download source**. If you are using the Official download source, the panel prompts you to switch; afterward, [repair the game](/en/cafe-launcher/operations#repair) so local files match the new manifest.

## Localization UID {#uid}

The Resource Panel uses an **8-uppercase-letter localization UID** (for example `ABCDEFGH`), which is distinct from the numeric account UID shown in-game.

| Source | How it works |
| --- | --- |
| Auto-detect (default) | Reads the `bluearchive.cafe` `uid` cookie from the local game Cookie Library (`AppData/LocalLow/YostarJP/BlueArchive/Cookies/Library` under the user profile on Windows, or inside the selected compatibility prefix on Linux) |
| Custom | Manually enter an 8-uppercase-letter UID and click **Save UID** to store it locally |

If no localization UID exists yet, launch the game once using the Cafe download source so it is generated, then return and click **Refresh**. Both UID source and custom UID are stored locally in `settings.json`; auto-detect reads the UID locally and never uploads the cookie file.

## Resource categories <span id="资源类别"></span> {#resource-categories}

| Category | Contents |
| --- | --- |
| Game Text | Chinese-translated story, UI, item, and skill text |
| Main Story Voice | Chinese voiceovers for the main story |
| Images & Videos | Localized images, banners, and videos |

Each category has an independent checkbox and displays version alignment between official and localized resources:

- **Ready**: Localized resources match the current game version.
- **Maintenance Pending**: Localized resources are not yet aligned with the latest official version; you may still check the option, though it will take effect once updated.
- **Loading / Failed**: Wait for loading to complete, or click **Refresh** to retry.

## Save and apply <span id="保存与生效"></span> {#save-and-apply}

Resource toggles use **batch saving**—toggling a checkbox does not send an immediate request:

1. Verify the target localization UID shown at the top of the panel.
2. Check or uncheck the three resource categories as desired.
3. Click **Save Settings** and wait for the confirmation status bar.
4. Restart the game for the updated server-side preferences to take effect.

Unchecking a category and saving reverts that category to original JP resources. **Save Settings** requires internet access and updates only server-side preferences for that UID; it does not directly rewrite local game files.

If you have unsaved toggle changes or an unsubmitted UID input, closing the panel (including pressing Esc), refreshing, switching UID sources, or submitting a different UID prompts for confirmation first. Checkboxes are locked while saving; if saving fails, your draft stays intact so you can retry.

Changing or clearing the local UID does not delete the server-side configuration for the previous UID; see the [Privacy Policy (Chinese)](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md).
