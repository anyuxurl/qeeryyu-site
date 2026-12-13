---
title: RetroChat：让 10 年前的老设备也能流畅用 AI
date: '2026-05-04'
description: 一款极简复古的 AI 对话客户端，Web / PWA，iOS 12 的老 Safari 也能丝滑流式打字。
featured: true
featuredOrder: 1
tags:
  - 开源项目
  - AI
  - 前端
---

现在的 AI 网页动辄几兆依赖，随便打开就卡死闪退。而我抽屉里还躺着一台 iPhone 5s、一个老 iPad，还有几台低配旧电脑——它们明明还能用，却被现代软件的体积挡在门外。

于是有了 **RetroChat**：一个极致轻量、复古风格的 AI 对话客户端。

- **在线体验**：[https://retro.134687.xyz](https://retro.134687.xyz)
- **项目地址**：[https://github.com/anyuxurl/retro-chat](https://github.com/anyuxurl/retro-chat)
- **适用平台**：Web / PWA（兼容现代浏览器，以及 10 年前的老旧 Safari / iOS 12+）

## 为什么做这个

其实就两个很单纯的目的。

**一是让老设备也能流畅聊天。** 我想让抽屉里吃灰的旧手机、旧平板、旧电脑，也能毫无压力地和现代大模型对话，真正把「电子垃圾」重新利用起来。

**二是给喜欢极简、复古风的人一个纯粹的选择。** 受够了现代软件花哨复杂的界面——如果你只想要一个安静、纯粹、打字机式流式输出的复古聊天窗口，它会很适合你。

## 核心特点

### 极致轻量，老设备秒开

没有任何臃肿的现代前端框架包袱。连 10 年前的老设备（比如 iOS 12 的 Safari）都能丝滑地流式打字输出，不白屏，不卡顿。

### 经典复古双主题

内置 **CRT 绿屏终端** 与 **老 Mac 经典灰白** 两套极简主题。低像素、纯文字，回归早期计算机的纯粹感。

### 自由接入任意大模型

支持自定义接入任何兼容 OpenAI 格式的接口，包括 DeepSeek、通义千问、Kimi、Moonshot，以及本地运行的 Ollama。

### 纯本地存储，尊重隐私

对话记录和你的 API Key 仅保存在当前浏览器的本地存储中，不设云端数据库。支持一键导出 / 导入 JSON 备份。

### 支持 PWA「安装」到主屏幕

可以像原生 App 一样添加到手机桌面，离线缓存资源，二次打开几乎秒进。

### （即将）支持 Vercel 一键免费部署

自带轻量后端代理与防刷限流机制。

## 截图预览

![CRT 绿屏终端主题](/images/retro-chat-crt.jpg "CRT 绿屏终端主题")

![老 Mac 经典灰白主题](/images/retro-chat-mac.jpg "老 Mac 经典灰白主题")

## 欢迎体验与交流

无论是想给家里的老设备找点用处，还是想找个清爽不打扰的极简 AI 工具，都欢迎来试试。

项目已完全开源，欢迎提建议或者吐槽：[https://github.com/anyuxurl/retro-chat](https://github.com/anyuxurl/retro-chat)
