# Windows 安装 <span id="windows-installation"></span> {#windows-平台安装文档}

支持 Windows 10 / 11（x64）。Windows 上可以直接运行游戏客户端，也可以选择[官方日文原版客户端 + Cafe 下载源](/cafe-launcher/)由启动器拉取汉化资源。

## 安装 <span id="installation"></span> {#一、安装}

### 1. Cafe Launcher（推荐） <span id="cafe-launcher"></span> {#_1-cafe-launcher-安装}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases">下载 Cafe Launcher</a>
  <a class="doc-btn alt" href="/cafe-launcher/installation">查看安装教程</a>
</div>

[Cafe Launcher](/cafe-launcher/) 是蔚蓝咖啡厅维护的第三方桌面启动器，支持一键安装、更新、修复游戏，并提供[资源面板](/cafe-launcher/resource-panel)直接开关三类汉化资源，免去进游戏公告面板配置的步骤。

> [!IMPORTANT]
> 首次使用向导中，中文系统默认选中 **Cafe 下载源**（提供汉化资源）；若改用「官方下载源」，游戏将是日文原版且没有汉化控制面板。切换下载源后需按提示执行一次「修复」。

### 2. 修改版官方启动器 <span id="alternative-windows-launcher"></span> {#_2-启动器安装}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://download.bluearchive.cafe/launcher/latest">下载汉化启动器压缩包</a>
</div>

下载得到 `BlueArchive_JP_Gamelauncher.zip`（基于官方启动器修改，当前为 v1.7.2 分支版本，会自动下载与更新汉化客户端本体）。

1. **先将压缩包完整解压**到本地文件夹，再运行其中的启动器程序（不要在压缩软件预览窗口里直接运行）。
2. 可覆盖官方原版启动器使用，也可放在独立目录并创建桌面快捷方式；启动器会自动处理客户端下载与版本更新。
3. 若弹窗提示 `VP9コーデックのインストールが必要です`，请前往 [Microsoft Store](https://apps.microsoft.com/detail/9n4d0msmp0pt) 安装免费的 VP9 视频扩展后重启游戏。

### 3. 备用方案：替换文本资源包 <span id="fallback-method"></span> {#_3-备用方案}

与官方原版客户端配合临时使用，仅含**文本汉化**且**字体显示异常**，不支持公告汉化、主线中配、图像视频、控制面板与登录加速，且文本不会自动更新。

从 [Releases](https://github.com/bluearchive-cafe/bluearchive-cafe/releases) 下载最新 `TableBundles.zip`，解压到 `安装目录\BlueArchive_JP\BlueArchive_Data\StreamingAssets\TableBundles\` 即可。

## 常见问题 <span id="faq"></span> {#二、常见问题}

### 启动游戏后没有汉化功能及控制面板 <span id="localization-and-the-control-panel-are-missing"></span> {#_1-启动游戏后没有汉化功能及控制面板}

- **Cafe Launcher 用户**：确认「设置 → 下载与网络 → 下载源」为 **Cafe**，并点击「修复」让本地文件与 Cafe 清单对齐；汉化资源需在[资源面板](/cafe-launcher/resource-panel)开启。
- **修改版官方启动器用户**：点击启动器内的「修复」检查游戏资源完整性；确认首次登录后已在[控制面板](/guide/)开启汉化并重启游戏。

### 提示 `セキュリティモジュールの初期化に失敗しました` 或弹窗闪退 <span id="anti-cheat-init-failed"></span><span id="_2-启动游戏后弹窗提示-セキュリティモジュールの初期化に失敗しました-或弹窗闪退"></span> {#セキュリティモジュールの初期化に失敗しました-appears-or-the-game-closes}

这是反作弊模块初始化失败。常见处理方法：

1. 完全退出游戏（含托盘进程）后重启电脑，再启动游戏。
2. 关闭其他游戏的反作弊程序、修改器、调试工具或可疑后台软件。
3. 检查系统时间与杀毒软件隔离记录，确认游戏目录未被安全软件拦截或损坏；必要时在 Cafe Launcher / 官方启动器中执行一次修复。
