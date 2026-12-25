# 反馈指南 <span id="feedback-guide"></span> {#反馈指南}

反馈 Cafe Launcher 问题时，请写清楚「做了什么、预期发生什么、实际发生了什么、何时发生」，并附上复现步骤与诊断日志。启动器缺陷与功能建议统一在 [GitHub Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues) 跟踪。

## 提交前 <span id="before-reporting"></span> {#提交前}

1. 在「设置 → 关于」确认当前版本与提交哈希，并检查是否已经是最新版（最新正式版可对照 [Releases](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/releases)）。
2. 先查看[常见问题](/cafe-launcher/faq)与已有 Issues 是否已有相同问题。
3. 记录报错发生的准确时间与完整错误原文，确认是每次必现还是偶发。
4. 按问题类型补充上下文：
   - **下载/网络**：下载源、代理模式、HTTP/2 开关、是否开了「允许本机或内网地址」、目标磁盘。
   - **Linux**：发行版、桌面会话（Wayland/X11）、运行器与 Proton 版本、MangoHud 状态。
   - **视频背景**：视频格式、音量/静音设置、动态效果选项及窗口是否可见。

## 反馈模板 <span id="what-to-include"></span> {#一份有效的反馈应包含}

复制以下模板到 Issue 中填写：

~~~text
标题：简要说明做了什么、发生了什么
启动器版本 / 提交 / 构建配置：
操作系统 / 架构：
游戏版本 / 当前任务状态：
下载源 / 代理 / 运行环境（如适用）：
复现步骤：
1.
2.
预期结果：
实际结果与完整错误原文：
发生时间 / 复现频率：
崩溃编号（如有）：
附件：脱敏后的截图、检查过的诊断日志 ZIP
~~~

## 导出日志 <span id="export-logs"></span> {#导出日志}

1. 打开「设置 → 高级 → 诊断」。如需更详细信息，可先把日志级别临时改为「调试」或「详细」，点击「保存」后再复现一次问题。
2. 点击「导出日志」（也可在[日志查看器](/cafe-launcher/operations#日志查看器)内点「导出日志」）。
3. 选择时间范围：全部（默认）、最近 1 小时、24 小时、7 天或 30 天。
4. 「日志文件」与「系统信息」默认勾选；「崩溃报告」和「用户数据」默认不勾选，按需选择。
5. 点击「导出」保存到本地，生成 `CafeLauncher_Logs_<时间戳>.zip`。
6. **打开压缩包检查内容后再上传**；排障结束后记得把日志级别改回「信息」并保存。

导出日志是在本地生成 ZIP，**不会自动上传到任何服务器**；取消导出或按 Esc 会返回原界面并保留未保存的设置草稿。

### 遇到崩溃信息窗口时 <span id="when-the-crash-report-window-appears"></span> {#遇到崩溃信息窗口时}

若启动器遇到不可恢复异常退出，会弹出独立的**崩溃信息窗口**，显示崩溃编号、时间、版本与提交哈希，并提供「查看技术细节」「打开日志目录」「复制详情」「退出启动器」按钮。请记下**崩溃编号和时间**，或下次启动后通过「导出日志」勾选「崩溃报告」一并打包。

## 截图与隐私 <span id="screenshots-and-privacy"></span> {#截图与隐私}

公开截图和日志前，请检查并遮盖个人目录路径、系统通知等隐私内容；日志中可能包含本地文件路径和汉化 UID。切勿上传 Cookie 文件、密码或访问令牌，也不要直接打包整个用户数据目录。

不适合公开在 GitHub 上的诊断材料，可发送至 <feedback@bluearchive.cafe> 并注明对应的 Issue 编号（如有）。数据处理方式见[隐私政策](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/blob/main/PRIVACY.md)。

## 其他反馈渠道 <span id="where-to-report"></span> {#其他反馈渠道}

| 问题类型 | 对应入口 |
| --- | --- |
| 启动器缺陷、兼容问题、功能建议 | [GitHub Issues](https://github.com/bluearchive-cafe/Cafe.Launcher.Avalonia/issues) |
| 汉化客户端（非启动器）问题 | [汉化客户端常见问题](/guide/qa) |
| 邮件 / 社区交流 | <feedback@bluearchive.cafe> · [QQ 交流群](https://qm.qq.com/q/YPU4KjGVmA) |
