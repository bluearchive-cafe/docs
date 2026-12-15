# Feedback Guide <span id="反馈指南"></span> {#feedback-guide}

When reporting a problem, explain what you did, what actually happened, and when it occurred, along with reproduction steps and diagnostic logs. Launcher bugs, compatibility issues, and feature requests are tracked on [GitHub Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues).

## Before reporting <span id="提交前"></span> {#before-reporting}

1. Check your version and commit hash under **Settings → About**, and verify whether an update is available.
2. Search the [FAQ](/en/cafe-launcher/faq) and existing Issues to avoid duplicates.
3. Note the exact time and verbatim error message; retry once if feasible to check reproducibility.
4. Gather relevant context:
   - **Download & network issues**: download source, proxy mode, HTTP/2 setting, whether **Allow Local or Private Network Addresses** is enabled, and target drive.
   - **Linux issues**: distribution, desktop session, runner, Proton build, and MangoHud state.
   - **Video background issues**: file format, volume, mute state, motion setting, and window visibility.

## What to include <span id="一份有效的反馈应包含"></span> {#what-to-include}

Copy and fill in the template below, starting reproduction steps from a clear initial state:

~~~text
Title: What you did and what happened
Launcher version / commit / build config:
OS / architecture:
Game version / active task state:
Download source / proxy / runtime (if applicable):
Steps to reproduce:
1.
2.
Expected result:
Actual result and verbatim error:
Time occurred / frequency:
Crash report ID (if any):
Attachments: redacted screenshots, reviewed diagnostic log ZIP
~~~

macOS and Linux are experimental platforms—always specify your full environment. macOS does not currently support launching the game.

## Export logs <span id="导出日志"></span> {#export-logs}

1. Open **Settings → Advanced → Diagnostics**. If more detail is needed, temporarily set Log Level to **Debug** or **Verbose**, click **Save**, and reproduce the issue.
2. Click **Export Logs** (also available inside the [log viewer](/en/cafe-launcher/operations#log-viewer)).
3. Choose a time range: **All** (default), **Last hour**, **Last 24 hours**, **Last 7 days**, or **Last 30 days**.
4. **Log files** and **System information** are always included; **Crash reports** and **User data** are optional and unchecked by default.
5. Click **Export** and choose a local save location to generate `CafeLauncher_Logs_<timestamp>.zip`.
6. Review the archive contents before attaching it to an Issue, and restore Log Level to **Information** afterward.

Canceling export or pressing Esc returns to the log viewer or Settings while keeping your settings draft; exporting does not save settings.

### When the crash report window appears <span id="遇到崩溃信息窗口时"></span> {#when-the-crash-report-window-appears}

If the launcher exits after an unrecoverable error, an isolated **crash report window** opens showing the **Report ID**, time, version, and commit, along with **View technical details**, **Open log folder**, **Copy details**, and **Exit launcher**. Note the Report ID and time, or check **Crash reports** when exporting logs on your next launch. Even if the window reports that the snapshot is unavailable, you can still export local logs the next time you start the launcher.

![Diagnostics export example (Chinese interface)](../../assets/screenshots/log-export.webp)

The exported ZIP includes current and rotated logs, `system-info.json`, plus recent runner output, prefix precheck reports, and metadata when present (Linux also captures related process snapshots, and system info may include desktop session, graphics capabilities, and Proton builds). Nothing is uploaded automatically. *Note: Shared screenshots show the Chinese interface and may come from earlier versions.*

> [!WARNING]
> Logs may contain local file paths or your localization UID; checking **User data** also includes settings, download checkpoints, and notice state. Review contents carefully before sharing and never post cookies, passwords, or access tokens publicly.

## Screenshots and privacy <span id="截图与隐私"></span> {#screenshots-and-privacy}

Redact account details, UIDs, personal paths, and notifications before posting screenshots, and never upload your entire user data directory directly. Game client crash logs and launcher logs diagnose different problems—keep them distinct.

Material unsuitable for public Issues can be sent to <feedback@bluearchive.cafe> with the corresponding Issue number. See the [Privacy Policy (Chinese)](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md) for data handling details.

## Where to report <span id="提交位置"></span> {#where-to-report}

| Problem type | Destination |
| --- | --- |
| Launcher bugs, compatibility issues, feature requests | [GitHub Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues) |
| Installation and everyday usage | [Overview](/en/cafe-launcher/), [FAQ](/en/cafe-launcher/faq) |
| Chinese localization client issues | [Chinese Localization FAQ](/en/guide/qa) |
