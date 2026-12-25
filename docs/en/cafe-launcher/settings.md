# Settings Reference <span id="设置参考"></span> {#settings-reference}

Click the gear icon in the upper-right corner of the main window to open Settings. The sidebar lists six categories: **General**, **Game**, **Download & Network**, **Appearance**, **Advanced**, and **About**.

::: tip Draft and Save rules
All six categories **share one draft**: appearance changes preview live, but nothing is written to disk until you click **Save** in the bottom bar. Discarding restores your previous settings and preview. Closing Settings or pressing Esc with unsaved changes asks whether to **Keep Editing** or **Discard**. Background game status refreshes never overwrite your unsaved draft.
:::

When Settings becomes available: Settings can be opened once the launcher reads the first reliable local settings snapshot. If the settings file is locked by another process (and cannot be read), the Settings button and Save stay disabled until the file is unlocked and refreshed. Controls also appear conditionally by OS and current selection (e.g. Compatibility runtime is Linux-only, and extraction algorithms appear only when Theme Color is set to **From Wallpaper**); the legacy `--show-hidden-settings` flag has been removed.

## General <span id="常规"></span> {#general}

### App preferences <span id="应用偏好"></span> {#app-preferences}

| Setting | Options | Default | Notes |
| --- | --- | --- | --- |
| Language | Auto (follow system), English, Simplified Chinese, Traditional Chinese, Japanese | Auto | Launcher UI language |
| Close action | Minimize to tray, Exit | Minimize to tray | Window close button; falls back to taskbar minimize when no tray exists |
| Action after launching game | Keep window open, Minimize to tray, Exit launcher | Minimize to tray | With Minimize to tray, the main window restores automatically after the game exits |
| Remember window position and size | On, Off | Off | Restore last window geometry at startup |

### Display <span id="显示"></span> {#display}

| Setting | Options | Default | Notes |
| --- | --- | --- | --- |
| Status panel | Hidden, Compact | Compact | Bottom status strip (session, verification, network, source, version); session items hide when idle |
| Remote content cards | On, Off | On | Notices, banners, news, and community links on the main window |

### Updates <span id="更新"></span> {#updates}

| Setting | Options | Default | Notes |
| --- | --- | --- | --- |
| Check for updates on startup | On, Off | On | Background launcher self-update check; only prompts when an update exists |
| Update channel | Stable, Beta | Stable for stable builds, Beta for prerelease builds | Whether the launcher receives prereleases; does not affect game version |

## Game <span id="游戏"></span> {#game}

| Group | Setting | Options / Default | Notes |
| --- | --- | --- | --- |
| Game files | Game install path | Local folder | Normalized to end with `YostarGames/BlueArchive_JP` when saved; maintenance buttons stay disabled while the path draft differs from the saved path |
| Game files | Launch verification | Local manifest (default), Remote manifest, None | Pre-launch file check, detailed below |
| Current installation | Game management | Open game folder, Repair, Uninstall | Acts on the **saved** install path (disabled while path draft is unsaved) |

### Launch verification <span id="启动校验模式"></span> {#launch-verification}

| Mode | Behavior | Use case |
| --- | --- | --- |
| Local manifest (default) | Checks presence and file size against local `manifest.json` | Fastest daily check |
| Remote manifest | Fetches remote manifest first, then checks presence and size | Suspect stale or damaged local manifest |
| None | Skips verification and starts directly | Temporarily bypass verification issues (does not mean files are intact) |

None of these modes performs CRC64 content checks—run **Repair** to verify contents. If fetching a remote manifest fails, launch verification lets you start anyway.

### Game window mode (after v1.6.1) <span id="游戏窗口模式"></span> {#game-window-mode}

> [!NOTE]
> This section describes a feature added **after the v1.6.1 release** on the current `main` source tree. It is not included in the v1.6.1 packages and will take effect in a future release.

| Setting | Options | Default | Notes |
| --- | --- | --- | --- |
| Game window mode | Follow game settings, Fullscreen, Windowed, Maximized / Minimized (Windows only) | Follow game settings | Follow game settings adds no flags; Fullscreen uses borderless-fullscreen flags so the Windows key keeps working; Windowed applies size flags; Maximized/Minimized start windowed and adjust via OS window APIs |
| Window size source | Follow launcher size, Custom width and height | — | Shown only for Windowed; Follow launcher size uses the launcher client area at launch |
| Window size (Width × Height) | Pixels | 1280 × 720 | Shown only for Custom width and height; clamped to 640×360–7680×4320; invalid input falls back to 1280×720 |

This affects only launcher-started game process arguments and window state; it never modifies game files or `game-launcher-config.json`. Windows desktop shortcuts (which run `run.bat` directly) do not apply it.

### Compatibility runtime (Linux only) <span id="兼容运行环境-仅-linux"></span> {#compatibility-runtime-linux-only}

| Setting | Default | Notes |
| --- | --- | --- |
| Runtime | Auto | Auto, UMU / Proton (experimental), Wine (experimental) |
| Runner path | Empty (auto-detect) | Custom path to `umu-run` or `wine`; editable when UMU or Wine is selected |
| Prefix path | Empty (launcher-managed) | Custom Prefix folder; empty creates isolated managed prefixes per runner |
| Proton path | Empty (auto-selected by UMU) | Choose a Proton folder; detected Steam `compatibilitytools.d` builds below can fill candidates |
| MangoHud | Off | Injects `MANGOHUD=1` for Wine/UMU child processes (you must install MangoHud yourself) |
| Runtime status | — | Shows current detection; click **Refresh** after installing a new runner |

Changing runner or path triggers background re-detection. Before launch, the launcher checks folder writability, executable mount permissions, and symlink support.

> [!NOTE]
> Linux game runtime and anti-cheat support are experimental. Previously verified combinations do not guarantee other drivers, Proton versions, or future game updates will work.

## Download & Network <span id="下载与网络"></span> {#download-and-network}

| Group | Setting | Options | Default | Notes |
| --- | --- | --- | --- | --- |
| Download | Download source | Official, Cafe | Cafe on Chinese systems, Official otherwise | Game manifest and resource source; run **Repair** after switching on an installed game |
| Download | Speed limit | Unlimited, 1, 5, 10, 25, 50 MB/s | Unlimited | Caps download bandwidth |
| Network | Proxy | Automatic system proxy, Direct connection (no proxy), System proxy (prefer manual settings) | Automatic system proxy | Applies to downloads, update checks, and remote images |
| Network | Enable HTTP/2 | On, Off | On | Negotiates HTTP/2 first, falls back to HTTP/1.1 |

**System proxy (prefer manual settings)** prefers explicit OS proxy settings (including SOCKS and GNOME settings on Linux) and falls back to automatic detection. Saved proxy and HTTP/2 preferences apply to subsequently created network clients. With Clash / mihomo Fake-IP mode, reserved fake IPs are not rejected on direct connections; switch back to automatic system proxy if connections fail.

## Appearance <span id="外观"></span> {#appearance}

Appearance changes preview immediately, persist on Save, and revert to saved background, colors, and volume when discarded.

### Theme and motion <span id="主题与动态效果"></span><span id="主题与动效"></span> {#theme-and-motion}

| Setting | Options | Default | Notes |
| --- | --- | --- | --- |
| Theme | Follow system, Light, Dark | Follow system | Light/dark appearance |
| Motion | Follow system, Full motion, Reduced motion | Follow system | Reduced motion disables spatial animations and banner auto-carousel, and pauses video backgrounds on their first frame |

### Background <span id="背景"></span> {#background}

| Setting | Options | Default | Notes |
| --- | --- | --- | --- |
| Background | Built-in default, Remote, Custom | Built-in default | Custom accepts a single image/video file or a folder (picks randomly on refresh, non-recursive) |
| Fit mode | Stretch, Fit, Cover | Cover | Scaling/cropping mode; **Fit** also shows **Wallpaper background color** (default `#FF000000`) to fill margins |
| Video volume / Mute | 0–100% with separate mute toggle | Volume 0, Mute off | Shown for video backgrounds; mute preserves the volume value |

Supports images `.png`, `.jpg`, `.jpeg`, `.bmp`, `.webp` and videos `.mp4`, `.mkv`, `.webm`. Video pauses automatically when the window is minimized, hidden to tray, or unfocused; playback failures fall back to the built-in static background with a notice. Wallpaper color extraction reads the embedded cover or first frame, not live frames; if extraction is still running when Settings opens, the palette updates automatically when it finishes. Custom media stays local and is never uploaded.

### Theme colors and advanced colors <span id="主题配色"></span><span id="主题与颜色"></span> {#theme-and-colors}

| Setting | Options | Default | Notes |
| --- | --- | --- | --- |
| Theme color | Default, System, From Wallpaper, Custom | Default | Accent color; **Custom** shows a color picker (default `#FF2E7DF6`) |
| Wallpaper palette | Swatches + Re-extract | — | Shown only for From Wallpaper |
| Advanced colors (collapsible) | Extraction algorithm (M3 Celebi + Score, Wu, Wsmeans, Octree), Variant (TonalSpot etc., 8 styles), Neutral color (Default, Seed following) | Celebi + Score / TonalSpot / Default | Collapsed by default; expanding it does not create unsaved changes. Extraction algorithm appears only for From Wallpaper |

## Advanced <span id="高级"></span> {#advanced}

| Group | Setting | Options / Default | Notes |
| --- | --- | --- | --- |
| Diagnostics | Log level | Verbose, Debug, Information (default), Warning, Error, Fatal | Applies after Save; temporarily use Debug/Verbose to reproduce and export logs |
| Diagnostics | Log files | View logs, Export logs | Opens the [Log Viewer](/en/cafe-launcher/operations#log-viewer) or diagnostic ZIP export without losing settings drafts |
| Network compatibility | Allow localhost or private network addresses | On, Off (default Off) | Only relaxes the "remote domain must resolve to public IP" rule for tools like hosts-based GitHub accelerators. Protocol/port/credential checks remain intact. Enable with care |
| Data and recovery | Open data folder, Reset settings | — | Opens the local data root folder; see warning below for Reset settings |

> [!WARNING]
> **Reset settings** applies immediately after confirmation—no Save click needed—and cannot be undone. Game files are not deleted. Export logs first if you are troubleshooting. See [Uninstall and Data](/en/cafe-launcher/uninstall) for file locations.

## About <span id="关于"></span> {#about}

Displays version, commit hash, build and platform details, plus links to check for updates, website, docs, source, privacy policy, and wallpaper credits.

**Check for updates** uses your saved update channel and proxy:

- **Windows (installer and portable) and Linux AppImage**: Download and verify against `SHA256SUMS` inside the app, then click **Restart to update** to let the standalone updater replace files.
- **Linux DEB / RPM / Arch packages**: After checksum verification, **Restart to update** opens an interactive terminal running `sudo` with your package manager (`sudo` password is typed in the terminal—never read or stored by the launcher).
- **macOS and Linux `tar.gz` (or when checksums/updaters are missing)**: A **Go to release page** button for manual download and installation.
