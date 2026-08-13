---
title: 常见问题
---

# 常见问题

## 安装 / 运行

### Linux 提示 glibc 版本过低？

MeatShell 需要 **glibc ≥ 2.35**（Ubuntu 22.04+ / Debian 12+）。若系统版本过低，建议升级系统或使用源码构建。

### Wayland 下没有应用图标？

Wayland 下首次安装图标后可能需要**注销重登一次**。

### macOS 提示「meatshell 已损坏，无法打开」？

这是因为应用未签名导致的隔离属性，执行以下命令即可：

```bash
xattr -dr com.apple.quarantine /Applications/meatshell.app
```

## 连接

### 首次连接提示确认主机密钥？

这是正常的 `known_hosts` 校验机制，用于防止中间人攻击。首次连接确认后会被记住，后续若密钥变化会再次提示。

### 支持哪些认证方式？

支持密码、私钥以及加密私钥（带密码短语）。其中**会话密码默认使用 ChaCha20-Poly1305 加密存储**。

## 使用

### 配置文件在哪里？

| 系统 | 路径 |
| --- | --- |
| Windows | `%APPDATA%/meatshell/sessions.json` |
| Linux | `~/.config/meatshell/sessions.json` |
| macOS | `~/Library/Application Support/meatshell/sessions.json` |

### 如何在所有会话中同时执行命令？

在命令输入框中输入命令，即可**群发到所有会话**，并支持命令历史回溯。

### 如何实现端口转发 / 隧道？

支持本地 `-L` / 远程 `-R` / 动态 `-D`（SOCKS5）三种端口转发方式，可满足内网穿透与跳板访问等场景。

## 其他

### 如何获取帮助或反馈问题？

欢迎前往 [GitHub Issues](https://github.com/yituorou/meatshell/issues) 提交问题或建议，也欢迎通过 Pull Request 参与贡献。

:::tip 提示
如果问题仍未解决，请带上系统环境、版本号与复现步骤提交 Issue，方便维护者快速定位。
:::
