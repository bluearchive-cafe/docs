# Feedback Guide <span id="反馈指南"></span> {#feedback-guide}

When reporting Cafe Launcher problems, describe what you did, what you expected, what actually happened, and when it occurred, along with reproduction steps and diagnostic logs. Bugs and feature requests are tracked in [GitHub Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues).

## Before reporting <span id="提交前"></span> {#before-reporting}

1. Check your version and commit hash under **Settings → About** and verify you are on the latest release listed on [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases).
2. Search this [FAQ](/en/cafe-launcher/faq) and existing Issues for duplicates.
3. Note the exact timestamp of the error, the full error message, and how often it reproduces.
4. Add context specific to the problem:
   - **Download/network**: download source, proxy mode, HTTP/2 toggle, whether "Allow localhost or private network addresses" is enabled, and target disk.
   - **Linux**: distro, desktop session (Wayland/X11), runner and Proton version, and MangoHud state.
   - **Video background**: video format, volume/mute settings, motion preference, and whether the window was visible.

## Issue template <span id="一份有效的反馈应包含"></span> {#what-to-include}

~~~text
Title: What you did and what happened
Launcher version / commit / build configuration:
Operating system / architecture:
Game version / current task state:
Download source / proxy / runtime environment (if relevant):
Reproduction steps:
1.
2.
Expected result:
Actual result and full error message:
Time of occurrence / frequency:
Crash ID (if any):
Attachments: redacted screenshots, reviewed diagnostic log ZIP
~~~

## Export logs <span id="导出日志"></span> {#export-logs}

1. Open **Settings → Advanced → Diagnostics**. For more detail, temporarily set log level to **Debug** or **Verbose**, click **Save**, and reproduce the issue once.
2. Click **Export logs** (also available inside the [Log Viewer](/en/cafe-launcher/operations#log-viewer)).
3. Choose a time range: All (default), last 1 hour, 24 hours, 7 days, or 30 days.
4. **Log files** and **System info** are checked by default; **Crash reports** and **User data** are unchecked by default—include them if relevant.
5. Click **Export** to save locally, producing `CafeLauncher_Logs_<timestamp>.zip`.
6. **Open and inspect the ZIP before attaching it.** Restore log level to Information and save after troubleshooting.

Export is performed locally and **never uploads anything automatically**. Canceling or pressing Esc returns to the previous screen with your unsaved settings draft intact.

### When the crash report window appears <span id="遇到崩溃信息窗口时"></span> {#when-the-crash-report-window-appears}

If the launcher terminates from an unrecoverable exception, a standalone **crash info window** shows a crash ID, timestamp, version, and commit, with buttons to view technical details, open the log folder, copy details, and exit. Note the **crash ID and time**, or include **Crash reports** in your next **Export logs**.

## Screenshots and privacy <span id="截图与隐私"></span> {#screenshots-and-privacy}

Before sharing screenshots and logs publicly, redact personal directory paths, system notifications, and localization UIDs. Never upload Cookie files, passwords, or access tokens, and do not zip the entire user data directory as a public attachment.

Diagnostic material you prefer not to post publicly can be emailed to <feedback@bluearchive.cafe> with the related Issue number (if any). See the [Privacy Policy](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md) for data handling.

## Where to report <span id="其他反馈渠道"></span> {#where-to-report}

| Issue type | Where to go |
| --- | --- |
| Launcher bugs, compatibility issues, feature requests | [GitHub Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues) |
| Localization client issues (outside the launcher) | [Localization Client FAQ](/en/guide/qa) |
| Email support | <feedback@bluearchive.cafe> |
