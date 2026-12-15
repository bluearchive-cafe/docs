# Settings Reference <span id="设置参考"></span> {#settings-reference}

Click the gear icon in the upper-right corner of the main window to open Settings. The sidebar lists six categories: **General**, **Game**, **Download & Network**, **Appearance**, **Advanced**, and **About**.

All six categories share one settings draft: appearance changes preview live, but changes persist to disk only when you click **Save** in the bottom bar; discarding restores your previous settings and appearance preview. Closing Settings or pressing Esc with unsaved changes prompts whether to discard.

When the launcher refreshes game status in the background, your unsaved edits and current appearance preview remain intact so you can keep editing, save, or discard. Controls appear conditionally based on your platform and selections (for example, Compatibility runtime appears only on Linux, and wallpaper extraction algorithms appear only when **From Wallpaper** is selected); the legacy `--show-hidden-settings` argument has been removed.

![Settings example (Chinese interface)](../../assets/screenshots/settings.webp)

![Unsaved changes dialog (Chinese interface)](../../assets/screenshots/dialog-unsaved-changes.webp)

*Note: Shared screenshots show the Chinese interface and may come from earlier versions; follow the text for current groups, labels, and controls.*

## General <span id="常规"></span> {#general}

Configure application preferences, main-window display elements, and launcher update behavior. Motion is under [Appearance → Theme and motion](#theme-and-motion).

### App preferences <span id="应用偏好"></span> {#app-preferences}

| Setting | Choices | Default | Purpose |
| --- | --- | --- | --- |
| Language | Automatic (system language), English, 简体中文, 繁體中文, 日本語 | Automatic (system language) | Launcher interface language |
| Close Behavior | Minimize to Tray, Exit | Minimize to Tray | Applies to the window close button and title bar right-click Close; falls back to taskbar minimize when no tray is available |
| After Game Launch | Keep Window Open, Minimize to Tray, Exit Launcher | Minimize to Tray | Action after the game starts; when set to **Minimize to Tray**, the main window auto-restores after the game exits |
| Remember window position and size | On, Off | Off | Restores the previous window position and size at startup |

Close behavior and after-game-launch behavior are independent. Operating-system close gestures (such as Alt+F4 or taskbar close) are not governed by Close Behavior, though they remain blocked while a game uninstall is in progress.

### Display <span id="显示"></span> {#display}

| Setting | Choices | Default | Purpose |
| --- | --- | --- | --- |
| Status panel | Hidden, Compact | Compact | Controls the optional bottom status row (game session, launch verification, network, download source, version; session is hidden when idle) |
| Remote Content Card | On, Off | On | Shows notices, banner carousel, news tabs, and community links; failed cards offer **Retry** in place |

### Updates <span id="更新"></span> {#updates}

| Setting | Choices | Default | Purpose |
| --- | --- | --- | --- |
| Update Check on Startup | On, Off | On | Checks for launcher updates in the background after initialization; notifies only when an update is available |
| Update Channel | Stable, Beta | Stable on release builds; Beta on prerelease builds | Controls whether launcher self-updates include prereleases; does not affect game updates |

In-app toast notifications are always enabled, use fixed durations by severity, and pause their timer while hovered.

## Game <span id="游戏"></span> {#game}

This category is divided into **Game Files**, **Current installation**, and **Game Runtime** (Linux only).

| Group | Setting | Choices | Default | Purpose |
| --- | --- | --- | --- | --- |
| Game Files | Game Install Path | Local directory | Initialized in setup wizard | Normalized to an absolute path ending in `YostarGames/BlueArchive_JP` |
| Game Files | Launch verification | Local Manifest, Remote Manifest, None | Local Manifest | How game files are checked before launch |
| Current installation | Game Management | Open game folder, Repair, Uninstall | — | Maintenance actions targeting the currently **saved** game path |

Editing the Game Install Path in Settings updates your draft and takes effect only after clicking **Save**. While the path draft differs from the saved path, the **Open game folder**, **Repair**, and **Uninstall** buttons are disabled to prevent targeting the wrong directory. Paths chosen in the first-install preparation dialog save immediately when starting installation or locating an existing game.

See [Game Operations](/en/cafe-launcher/operations) for full repair and uninstall workflows.

### Launch verification <span id="启动校验模式"></span> {#launch-verification}

| Mode | Behavior | When to use |
| --- | --- | --- |
| Local Manifest (default) | Checks file existence and size against local `manifest.json` | Everyday launches; fastest option |
| Remote Manifest | Fetches the remote manifest, then checks existence and size | When the local manifest may be stale or damaged |
| None | Skips verification and launches directly (status panel shows disabled) | Temporarily isolating a verification issue |

Both manifest modes check only file existence and size, not file contents; run CRC64 **Repair** if files may be corrupted. If the remote manifest cannot be fetched, launch verification allows launch to proceed, which does not confirm full file integrity.

### Compatibility runtime (Linux only) <span id="兼容运行环境-仅-linux"></span> {#compatibility-runtime-linux-only}

| Setting | Default | Purpose |
| --- | --- | --- |
| Runtime | Auto | Choices: Auto, UMU / Proton (Experimental), Wine (Experimental) |
| Runner path | Blank (auto-detect) | Custom `umu-run` or `wine` executable; editable only when UMU / Proton or Wine is selected |
| Wine prefix path | Blank (managed by launcher) | Choose a folder or type manually; leaving blank uses separate launcher-managed prefixes per runner |
| Proton path | Blank (UMU auto-select) | Choose a folder or type manually |
| Installed Proton builds | — | Appears when native Steam or Flatpak Steam `compatibilitytools.d` builds are found; suggestions only (selecting one fills Proton path without auto-switching) |
| MangoHud | Off | Sets `MANGOHUD=1` on Wine / UMU game child processes only for Vulkan / DXVK overlay (requires separately installed MangoHud; no OpenGL injection) |
| Runtime status | — | Displays current detection result; click **Refresh** after installing a runner or Proton build |

Changing the runtime or runner path triggers background re-detection; stale results never overwrite newer settings. Before launch, the launcher checks writability, mount execution permissions, and symlink support and offers guidance if checks fail.

> [!NOTE]
> Linux compatibility runtime support is experimental. Historical hardware testing covered `Arch Linux + UMU 1.4.4 + UMU-Proton 10.0-4 + NTFS3`, but anti-cheat compatibility changes with runners, Proton builds, drivers, and game updates and is not guaranteed on other setups.

## Download & Network <span id="下载与网络"></span> {#download-and-network}

This category is divided into **Downloads** and **Network**:

| Group | Setting | Choices | Default | Purpose |
| --- | --- | --- | --- | --- |
| Downloads | Download Source | Official, Cafe | Cafe on Chinese UI cultures; Official otherwise | Server supplying game manifests and patch files |
| Downloads | Download Speed Limit | Unlimited, 1, 5, 10, 25, 50 MB/s | Unlimited | Caps game download bandwidth |
| Network | Proxy | Automatic system proxy, Direct connection (no proxy), System proxy (prefer manual settings) | Automatic system proxy | Proxy applied to game downloads, update checks, remote images, and other launcher requests |
| Network | Enable HTTP/2 | On, Off | On | Prefers HTTP/2 for new connections, falling back to HTTP/1.1 |

| Proxy mode | Behavior |
| --- | --- |
| Automatic system proxy | Uses the runtime's default system proxy detection |
| Direct connection (no proxy) | Explicitly bypasses all system and environment proxies |
| System proxy (prefer manual settings) | Prefers explicit OS proxy settings (including SOCKS proxies; reads GNOME settings on Linux), falling back to automatic detection |

Saved proxy and HTTP/2 preferences apply to subsequent network clients, including manual update checks. Switching download sources when the game is installed prompts you to repair so local files match the new manifest.

With Clash / mihomo Fake-IP, direct DNS responses in IPv4 `198.18.0.0/15` or IPv6 `fc00::/7` are not rejected solely for being in those ranges; if connections still fail, switch back to automatic system proxy or review your proxy's TUN / Fake-IP configuration.

## Appearance <span id="外观"></span> {#appearance}

Organized as **Theme and motion → Background → Theme colors**. Changes preview live, persist on Save, and restore previous backgrounds, colors, video volume, and mute state on discard.

### Theme and motion <span id="主题与动态效果"></span><span id="主题与动效"></span> {#theme-and-motion}

| Setting | Choices | Default | Purpose |
| --- | --- | --- | --- |
| Appearance Theme | System, Light, Dark | System | Follows OS theme or fixes light/dark appearance |
| Motion | Follow system, Full motion, Reduced motion | Follow system | Governs UI animations, automatic banner rotation, and video background playback |

**Full motion** honors your explicit in-app choice even if OS animations are disabled. **Reduced motion** disables spatial transitions, automatic banner rotation, and video playback, pausing video backgrounds on their first frame as a still.

### Background <span id="背景"></span> {#background}

| Setting | Choices | Default | Purpose |
| --- | --- | --- | --- |
| Background | Bundled, Remote, Custom | Bundled | Background source; Custom supports local images and videos |
| Current background | Source name, path, and thumbnail | — | Bundled/Remote show source names (hover Remote for URL); Custom shows the active file path |
| Custom Background | Choose Image or Video, Choose Folder, Clear | — | Visible for Custom only; folder mode picks a random supported file from direct children on refresh (non-recursive) |
| Wallpaper Fit | Fill, Fit, Cover | Cover | How images or videos scale and crop in the window |
| Background Fill Color | Custom color | `#FF000000` | Visible in **Fit** mode only; fills letterboxing around the background |
| Video volume / Mute | 0–100%, independent Mute toggle | Volume 0, Mute off | Visible when a video is selected; muting preserves the chosen volume and unmuting restores it |

Supported image formats: `.png`, `.jpg`, `.jpeg`, `.bmp`, `.webp`. Supported video formats: `.mp4`, `.mkv`, `.webm`. In folder mode, changing volume, mute, fit mode, or window size does not pick a new random file.

Local video backgrounds are supported on Windows x64, Linux x64, and macOS Apple Silicon (portable builds bundle the runtime; Linux system packages install it via the package manager). Playback pauses while minimized, hidden to tray, or unfocused, and resumes when visible/active again; reduced motion pauses on the first frame. Before the first frame is ready or on playback failure, the launcher falls back to the bundled static background and notifies you.

Video thumbnails prefer embedded MP4 cover art, falling back to the first frame with a video badge; wallpaper color extraction uses the original cover or first frame and does not recalculate per frame. Custom media stays local and is never uploaded. Bundled artwork credits appear under **About**.

### Theme colors <span id="主题配色"></span><span id="主题与颜色"></span> {#theme-and-colors}

| Setting | Choices | Default | Purpose |
| --- | --- | --- | --- |
| Theme Color | Default, System, From Wallpaper, Custom | Default | Accent color for buttons, progress bars, links, and highlights |
| Wallpaper Palette | Extracted swatches + **Extract Again** | — | Visible when Theme Color is **From Wallpaper** |
| Custom theme color | Color palette | `#FF2E7DF6` | Visible when Theme Color is **Custom** |

### Advanced colors <span id="高级配色"></span> {#advanced-colors}

Collapsed by default; expanding or collapsing affects only the current UI state and does not create unsaved changes:

| Setting | Choices | Default | Purpose |
| --- | --- | --- | --- |
| Color extraction algorithm | M3 Celebi + Score, Wu, Wsmeans, Octree (legacy) | M3 Celebi + Score | Visible only when Theme Color is **From Wallpaper** |
| Palette variant | Tonal Spot, Vibrant, Expressive, Fidelity, Content, Monochrome, Neutral, Rainbow | Tonal Spot | Material 3 scheme style |
| Neutral colors | Default, Follow theme color | Default | Uses default brand neutrals or generates neutrals from the active accent |

## Advanced <span id="高级"></span> {#advanced}

This category is divided into **Diagnostics**, **Network Compatibility**, and **Data and recovery**.

### Diagnostics <span id="诊断"></span> {#diagnostics}

| Setting | Choices | Default | Purpose |
| --- | --- | --- | --- |
| Log Level | Verbose, Debug, Information, Warning, Error, Fatal | Information (Release builds) | Controls local diagnostic log verbosity |
| Log Files | View Log, Export Logs | — | Opens the [log viewer](/en/cafe-launcher/operations#log-viewer) or [diagnostics ZIP export](/en/cafe-launcher/feedback#export-logs) |

For difficult issues, temporarily raise Log Level to **Debug** or **Verbose**, click **Save**, reproduce the problem, export logs, and restore the default level afterward. Both View Log and Export Logs overlay Settings without discarding your draft; press Esc to step back.

### Network compatibility <span id="网络兼容"></span> {#network-compatibility}

| Setting | Choices | Default | Purpose |
| --- | --- | --- | --- |
| Allow Local or Private Network Addresses | On, Off | Off | When on, skips only the check requiring remote DNS results to resolve to public IPs—intended for trusted local services such as hosts-based GitHub accelerators |

Enabling this option does not relax scheme (`http`/`https`), port (`80`/`443`), userinfo, or literal local/private address restrictions. Use it only when you understand the risk; see the [Privacy Policy (Chinese)](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md).

### Data and recovery <span id="重置设置"></span> {#reset-settings}

- **Open Data Directory**: Opens the launcher's data root folder in the system file manager to inspect settings, logs, or cache.
- **Reset Settings**: Restores all launcher settings to defaults.

> [!WARNING]
> **Reset Settings** takes effect **immediately** after confirmation without clicking Save and cannot be undone. Export logs first if you are troubleshooting. Resetting does not delete game files; see [Uninstall and Data](/en/cafe-launcher/uninstall).

## About <span id="关于"></span> {#about}

Displays the application version, commit hash, build configuration, .NET / Avalonia versions, and platform details, along with **Check for Updates**, official website, help docs, source and release repositories, issue tracker, contributors, special thanks, privacy policy, wallpaper credits, and disclaimer.

Clicking **Check for Updates** uses your saved update channel and proxy:

- **Windows (Installer and Portable) and Linux x64 AppImage**: Read release notes → Download → verify against the release's `SHA256SUMS` → **Restart to Update**, where the independent updater helper applies the update and restarts the launcher.
- **Linux x64 DEB, RPM (Fedora-based DNF), and Arch packages**: After `SHA256SUMS` verification, **Restart to Update** exits the launcher and opens an interactive terminal invoking `apt-get`, `dnf`, or `pacman` via `sudo`; the launcher never reads or stores your password.
- **macOS and Linux `tar.gz` (or when a verifiable package or update tool is unavailable)**: The update dialog explains why and offers **Open Release Page** for manual installation. Release notes support remote images and links; image failures do not block reading or updating.
