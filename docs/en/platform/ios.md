# iOS Installation <span id="ios-平台安装文档"></span> {#ios-installation}

Works on iPhone and iPad. The localization build uses bundle ID `cafe.YostarJP.BlueArchive` and **can be installed alongside the official JP client** (their data is separate).

With a free Apple ID, **every sideloaded app expires after 7 days** unless refreshed. If it expires, the app won't open until refreshed (your saved data inside the app remains).

## Installation <span id="一、安装"></span> {#installation}

### 1. AltStore <span id="_1-altstore-安装"></span> {#altstore}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://bluearchive.cafe/altstore">Add AltStore Source</a>
  <a class="doc-btn alt" href="https://altstore.io">AltStore website</a>
</div>

1. Follow AltStore's setup guide to install AltServer on your computer and AltStore on your device.
2. Tap **Add AltStore Source** above (or add `https://bluearchive.cafe/altstore` manually under Sources) and install the client from the source, which supports in-app updates.
3. Keep your device and computer on the same Wi-Fi network with AltServer running to refresh.

> [!TIP]
> Enable launch at login in AltServer and Background Refresh in AltStore to refresh automatically over Wi-Fi. Direct link: `altstore://source?url=https://bluearchive.cafe/altstore`.

### 2. SideStore <span id="_2-sidestore-安装"></span> {#sidestore}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://bluearchive.cafe/sidestore">Add SideStore Source</a>
  <a class="doc-btn alt" href="https://sidestore.io">SideStore website</a>
</div>

1. Complete initial SideStore setup with a computer and configure LocalDevVPN.
2. Add `https://bluearchive.cafe/sidestore` as a source in SideStore and install the client. SideStore supports automatic updates and on-device refreshing without a computer.
3. Keep LocalDevVPN enabled for refreshes and enable Background Refresh in SideStore settings.

### 3. Manual self-signing <span id="_3-自签安装"></span> {#manual-self-signing}

<div class="doc-actions">
  <a class="doc-btn brand" href="https://download.bluearchive.cafe/ios/latest">Download iOS IPA</a>
</div>

Download the IPA and install it with a signing tool such as [Impactor](https://impactor.claration.dev) or [i4Tools](https://www.i4.cn). This does **not** support automatic client updates—download and re-sign the new IPA over the existing app (preserving data) after major game updates.

## FAQ <span id="二、常见问题"></span> {#faq}

### How can I avoid refreshing every seven days? <span id="_1-如何避免续签应用"></span> {#how-can-i-avoid-refreshing-every-seven-days}

The 7-day limit comes from Apple's free developer provisioning. A paid Apple Developer membership (1-year validity) or a purchased signing certificate extends this period, bounded by that certificate's own expiry date.

### “Use of unauthorized apps” appears and the game closes <span id="_2-启动后弹窗提示-use-of-unauthorized-apps-并闪退"></span> {#use-of-unauthorized-apps-appears-and-the-game-closes}

Usually caused by a jailbroken environment or the signing tool modifying the app bundle. Disable jailbreak tweaks or switch signing tools, making sure the tool does not inject/modify app contents, then reinstall.
