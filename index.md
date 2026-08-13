---
layout: home

hero:
  name: "MeatShell"
  text: "轻量级 · 低内存 · 原生性能"
  tagline: 一个由 Rust + Slint 编写的 SSH / 终端客户端，灵感来自 FinalShell。保留核心体验的同时，把内存占用从 400 MB+ 的 JVM 压到几十 MB 原生级别。
  image:
    src: /res/icon.png
    alt: MeatShell Logo
  actions:
    - theme: brand
      text: 立即下载
      link: /docs/Download
    - theme: alt
      text: 查看代码
      link: https://github.com/yituorou/meatshell

features:
  - icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>'
    title: 内存安全
    details: 纯 Rust 编写，无 JVM / 无 GC 开销。Finalshell 同款体验，内存占用从 400 MB+ 压到几十 MB 原生级别。
  - icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M6 9l3 3-3 3"/><path d="M14 15l3-3-3-3"/></svg>'
    title: 完整终端模拟
    details: 完整 VT/ANSI 终端模拟，btop / htop / vim 全屏正常渲染，多标签页 + 分屏一应俱全。
  - icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    title: 安全可靠
    details: 会话密码使用 ChaCha20-Poly1305 加密存储，known_hosts 主机密钥校验，连接全程可信任。
  - icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M13 2v7h7"/></svg>'
    title: 内置 SFTP
    details: SFTP 文件浏览 + 拖拽上传 / 下载，终端内 ZMODEM 接收，远程文件管理轻松搞定。
  - icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
    title: 端口转发
    details: 本地 -L / 远程 -R / 动态 -D（SOCKS5）隧道全支持，内网穿透与跳板访问一步到位。
  - icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><line x1="12" y1="15" x2="12" y2="15.01"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/></svg>'
    title: 代码开源
    details: MeatShell 完全开源，MIT OR Apache-2.0 双许可，你可以自由修改并使用。
---