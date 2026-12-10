# Settings Reference <span id="设置参考"></span> {#settings-reference}

Open Settings with the gear in the upper-right corner. Six categories cover General, Game, Download and Network, Appearance, Advanced, and About. Select a category, edit, then choose Save.

Edits form a draft. Appearance previews immediately but persists only on save; discarding restores it. Closing or pressing Esc with changes asks whether to discard. Reset, immediate main-window path actions, and Resource Panel saves are separate operations described below.

![Settings example](../../assets/screenshots/settings.webp)

Shared screenshots show Chinese and may come from earlier versions; follow the text for current groups and controls.

![Unsaved changes](../../assets/screenshots/dialog-unsaved-changes.webp)

## General <span id="常规"></span> {#general}

Configure application preferences, main-window information, and launcher updates. Motion is under [Appearance](#theme-and-motion).

### App preferences <span id="应用偏好"></span> {#app-preferences}

| Setting | Choices | Purpose |
| --- | --- | --- |
| Language | Automatic, English, Simplified Chinese, Traditional Chinese, Japanese | Interface language; Automatic follows the system |
| Close behavior | Minimize to tray, Exit | What the window close button does |
| After game launch | Keep window open, Minimize to tray, Exit launcher | Action after the game is successfully started |
| Remember window position and size | On, Off | Restore the launcher window layout at startup |

Close behavior and after-game-launch behavior are independent. Both default to minimizing to tray. When **After game launch** is set to **Minimize to tray**, the main window is automatically restored after the game exits. Window position and size memory is off by default.

### Display <span id="显示"></span> {#display}

| Setting | Choices | Purpose |
| --- | --- | --- |
| Status panel | Hidden, Compact | Visibility and detail of the bottom status area |
| Remote content cards | On, Off | Notices and banners; a failed card provides a Retry action in place |

Compact status and remote content are enabled by default. The status panel shows game session, launch verification, network, download source, and version; the session item is hidden when no game session exists.

### Updates <span id="更新"></span> {#updates}

| Setting | Choices | Purpose |
| --- | --- | --- |
| Check for updates at startup | On, Off | Check the selected channel after initialization |
| Update channel | Stable, Beta | Whether launcher updates include prereleases |

Startup checks are on by default. Stable builds default to stable; prerelease builds default to beta. Channels affect launcher releases, while game updates follow game versions.

Toasts are always enabled, use fixed durations by type, and pause their timer on pointer hover.

## Game <span id="游戏"></span> {#game}

| Setting | Choices | Purpose |
| --- | --- | --- |
| Game installation path | Local directory | Normalized to an absolute path ending in `YostarGames/BlueArchive_JP`; use Open Game Directory to view it |
| Launch verification | Local manifest, Remote manifest, None | How files are checked before launch |
| Game management | Open Game Directory, Repair, Uninstall | Uninstall removes the entire game directory by default, with an option to remove the launcher-managed compatibility environment |

Path selection here edits the draft and requires Save. Change Path and Select Game Directory in the main window save immediately and refresh status.

See [Game operations](/en/cafe-launcher/operations) for repair and removal. Uninstall includes files outside the manifest; review the full path first.

### Launch verification <span id="启动校验模式"></span> {#launch-verification}

| Mode | Behavior | When to use it |
| --- | --- | --- |
| Local manifest | Check file existence and size against the local `manifest.json` | Default and fastest option |
| Remote manifest | Fetch the remote manifest, then check existence and size | If the local manifest may be outdated or damaged |
| None | Attempt to launch directly; the status panel shows verification disabled | Temporarily isolate a verification problem |

Local manifest is the default. Both manifest modes check only existence and size; use CRC64 repair for damaged contents. Verification allows launch when a remote manifest cannot be obtained; this is not evidence of full integrity.

### Compatibility runtime (Linux only) <span id="兼容运行环境-仅-linux"></span> {#compatibility-runtime-linux-only}

| Setting | Purpose |
| --- | --- |
| Runtime | How the Windows game client is launched: Auto, Windows (Native), UMU / Proton (Experimental), or Wine (Experimental); Linux options are experimental, and XIGNCODE3 anti-cheat has been tested on one specific setup (Arch + UMU 1.4.4 + UMU-Proton 10.0-4 + NTFS3) but not on others |
| Runner path | Custom `umu-run` or `wine` executable; leave blank for automatic detection |
| Prefix path | Choose a directory in settings or type it manually; leave blank for separate prefixes managed by Cafe Launcher for each runner |
| Proton path | Choose a directory in settings or type it manually; leave blank for UMU's automatic selection |
| Installed Proton builds | Lists builds found in Steam and Flatpak Steam; suggestions only, never selected automatically; choosing one only fills the Proton path |
| MangoHud | Off by default; enables the Vulkan / DXVK performance overlay for Wine / UMU launches on Linux; install MangoHud separately |
| Runtime status | Detection result for the current runtime, such as available, unavailable, or not found; use Refresh to check again and retry after a failure |

Runtime selection defaults to Auto. Changing the runner or runner path starts a new background detection; stale results never overwrite the latest configuration. Install the compatibility layer separately. Leaving Prefix blank uses separate launcher-managed directories per runner. Before launch, the launcher checks writability, mount execution permissions, symlink support, and related conditions and offers guidance on failure.

Historical hardware testing includes Arch Linux + UMU 1.4.4 + UMU-Proton 10.0-4 with game files on NTFS3. That combination was tested; other setups and later anti-cheat versions are not guaranteed.

MangoHud is off by default and requires a separately installed Vulkan layer. It affects only Linux Wine / UMU game child processes for Vulkan / DXVK; no automatic installation or OpenGL injection is provided.

## Download and Network <span id="下载与网络"></span> {#download-and-network}

| Setting | Choices | Purpose |
| --- | --- | --- |
| Proxy | Automatic system proxy, Direct connection (no proxy), System proxy (prefer manual settings) | Proxy for game downloads, update checks, remote images, and other launcher requests |
| Enable HTTP/2 | On, Off | Prefer HTTP/2 for new requests, falling back to HTTP/1.1 |
| Download source | Official, Cafe | Server used for game patch files |
| Download speed limit | Unlimited, 1, 5, 10, 25, 50 MB/s | Limit download bandwidth |

Defaults are automatic system proxy, HTTP/2 enabled, and unlimited speed. Chinese system languages initially choose Cafe; other languages choose Official.

| Proxy mode | Behavior |
| --- | --- |
| Automatic system proxy | Runtime system proxy detection |
| Direct connection | Explicitly bypass every proxy |
| System proxy (prefer manual settings) | Prefer an explicit system proxy, otherwise automatic detection; Linux reads GNOME settings |

Saved proxy and HTTP/2 preferences apply when later network clients are acquired. Manual update checks also use saved values. Repair when prompted after switching sources so files match the new manifest.

With Clash / mihomo Fake-IP, direct DNS results in IPv4 `198.18.0.0/15` or IPv6 `fc00::/7` are not rejected solely for being in those ranges. If a connection still fails, try automatic system proxy or review the proxy's TUN / Fake-IP settings.

## Appearance <span id="外观"></span> {#appearance}

Groups follow Theme and motion → Background → Theme colors. Changes preview immediately, persist on Save, and restore previous backgrounds, colors, volume, and mute state on discard.

### Theme and motion <span id="主题与动效"></span> {#theme-and-motion}

| Setting | Choices | Purpose |
| --- | --- | --- |
| Theme | Follow system, Light, Dark | Follow the system or select a fixed appearance |
| Motion | Follow system, Full motion, Reduced motion | Interface animation, automatic banner rotation, and video background playback; reduced motion shows the video's first frame as a still |

Theme and motion follow system preferences by default. Full motion honors your explicit in-app selection. Reduced motion stops spatial transitions, automatic banner rotation, and video playback; the video background pauses on its first frame as a still.

### Background <span id="背景"></span> {#background}

| Setting | Choices | Purpose |
| --- | --- | --- |
| Background | Bundled, Remote, Custom | Background source; Custom supports images and local video |
| Current background | Source name, file path, and thumbnail | Bundled and Remote show source names; hover for the remote URL, or see the selected custom file's path |
| Custom background | Choose Image or Video, Choose folder, Clear | Shown for Custom backgrounds; a folder selects a supported file at random on refresh without scanning subfolders |
| Wallpaper fit | Fill, Fit, Cover | How the image or video fits the window |
| Background fill color | Custom color | Shown only in Fit mode, to fill the area around the background |
| Video background volume | 0–100%, default 0 | Shown for videos; Mute retains the selected volume and unmuting restores it |

The bundled background is the default, and wallpaper fit defaults to Cover. Image formats: .png, .jpg, .jpeg, .bmp, .webp. Video formats: .mp4, .mkv, .webm. Folder selection randomly chooses a supported file at that level only. Volume, mute, fit, and window-size changes do not choose another file.

Video backgrounds are supported on Windows x64, Linux x64, and macOS Apple Silicon. Portable packages include the runtime; Linux system packages install it through the package manager. Playback failures show the bundled static fallback and a notice. The static background remains until the first frame is ready. Playback pauses while minimized, hidden to tray, or while the window is not focused, and resumes when visible or active again; reduced motion pauses playback and shows the first frame as a still. Volume defaults to 0; mute defaults to off. You can adjust retained volume while muted.

Thumbnails prefer embedded MP4 cover art, otherwise the first frame, with a video marker. Colors use the original cover or frame and do not change during playback. Media stays local and is not uploaded. See About for bundled artwork attribution.

### Theme colors <span id="主题配色"></span><span id="主题与颜色"></span> {#theme-and-colors}

| Setting | Choices | Purpose |
| --- | --- | --- |
| Accent color | Default, System, From wallpaper, Custom | Color for buttons, progress, links, and highlights |
| Wallpaper palette | Colors extracted from the current background | Shown for wallpaper-derived accents; select a seed color or refresh the palette |
| Custom accent | Custom color | Shown for Custom accents |

The project accent is the default. The wallpaper palette appears only for wallpaper-derived colors; the custom picker appears only for Custom. Select a seed color from the current image or video cover/first frame, or refresh the palette.

### Advanced colors <span id="高级配色"></span> {#advanced-colors}

Collapsed by default; expand to adjust:

| Setting | Choices | Purpose |
| --- | --- | --- |
| Extraction algorithm | M3 Celebi + Score, Wu, Wsmeans, Octree (Legacy) | Shown for wallpaper-derived accents only |
| Color variant | TonalSpot, Vibrant, Expressive, Content, Fidelity, Neutral, Rainbow, Monochrome | Style of the generated M3 scheme |
| Neutral colors | Default, Follow theme color | Default neutrals or neutrals generated from the current accent |

Defaults are M3 Celebi + Score, TonalSpot, and default neutrals. Expanding or collapsing changes only the session's interface state, not settings.

## Advanced <span id="高级"></span> {#advanced}

View and export diagnostic information, or reset settings.

### Diagnostics <span id="诊断"></span> {#diagnostics}

| Setting | Choices | Purpose |
| --- | --- | --- |
| Log level | Verbose, Debug, Information, Warning, Error, Fatal | Amount of diagnostic detail |
| Log files | View Log, Export Logs, Open Data Directory | Browse, export, or locate local logs |

Release builds default to Information. Temporarily increase to Debug or Verbose if needed, save, reproduce, export, then restore the previous level.

The [log viewer](/en/cafe-launcher/operations#log-viewer) filters only loaded records. [Export logs](/en/cafe-launcher/feedback#export-logs) creates a local ZIP for a selected time range without uploading. Open Data Directory identifies the actual storage location.

View and export logs can overlay Settings without discarding the draft. Exporting from the viewer opens another layer; Esc returns to the viewer and then to the original Settings entry. If settings still have changes, closing Settings still asks whether to discard them.

### Network compatibility <span id="网络兼容"></span> {#network-compatibility}

| Setting | Choices | Purpose |
| --- | --- | --- |
| Allow local or private network addresses | On, Off | Off by default; when on, only the "resolved address must be public" check is skipped, for trusted local services such as hosts-based GitHub accelerators |

This option does not relax scheme, port, user-information, or literal-address restrictions. Use it only when you understand the risk; see the [privacy policy (Chinese)](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md).

### Reset settings <span id="重置设置"></span> {#reset-settings}

> [!WARNING]
> Reset immediately restores all launcher settings to defaults, requires no further Save, and cannot be undone. Confirm that you no longer need the current configuration.

Export required diagnostic records first if investigating a problem. Reset does not uninstall the game; see [Uninstall and data](/en/cafe-launcher/uninstall).

## About <span id="关于"></span> {#about}

Shows the application version, commit, build configuration, .NET, Avalonia, and platform. It provides launcher update checks, website and help links, source and release repositories, feedback, privacy information, wallpaper attribution, and the disclaimer.

Manual checks use the saved update channel and proxy. Windows and Linux x64 (AppImage, DEB, RPM, Arch) follow: read release notes → Download → verify against the same release's `SHA256SUMS` → Restart to Update. Windows and Linux AppImage apply the update through a separate updater helper after the launcher exits; Linux DEB, RPM (Fedora-based DNF), and Arch packages invoke the corresponding package manager with `sudo` in an interactive terminal, and the launcher never reads or stores your password.

If a verifiable package, checksum, or required update tool (the updater helper, or the Linux package manager, terminal, and `sudo`) is missing, the dialog explains why and offers Open Release Page. macOS and Linux `tar.gz` always use that action for manual installation. Release notes support remote images and links; failed images do not block text or update actions.
