---
title: 下载与安装
---

# 下载与安装

您可以通过以下官方途径获取 MeatShell 客户端。所有下载地址均为官方发布，请勿从第三方渠道下载，以免带来安全风险。

:::info 下载说明
部分镜像渠道可能更新不及时，有条件的建议优先使用 GitHub Releases。
:::

## GitHub Releases

如果您的网络能稳定访问 GitHub，强烈推荐使用此方式获取最新版本。

<DownloadCard icon="github" href="https://github.com/yituorou/meatshell/releases" title="GitHub Releases" sub="三平台最新二进制 · 官方首选渠道" />

## Windows

1. 下载 `meatshell-*-windows-x86_64.zip`
2. 解压后双击 `meatshell.exe` 即可运行

## Linux

```bash
tar -xzf meatshell-*-linux-x86_64.tar.gz
cd meatshell-*-linux-x86_64
./meatshell                                  # 直接运行

# 可选：安装应用图标 + 启动器入口（Dock / 应用列表里显示图标）
chmod +x install-linux.sh && ./install-linux.sh
```

:::warning 系统要求
需要 glibc ≥ 2.35（Ubuntu 22.04+ / Debian 12+）。Wayland 下首次安装图标后可能需要注销重登一次。
:::

### 从源码运行

从源码 `cargo run`（Linux Mint / Ubuntu / Debian）需要先安装 Slint/winit/rfd 等系统开发包：

```bash
sudo apt update
sudo apt install -y --no-install-recommends \
  build-essential pkg-config cmake \
  libfontconfig1-dev libfreetype6-dev \
  libxcb1-dev libxcb-render0-dev libxcb-shape0-dev libxcb-xfixes0-dev \
  libxkbcommon-dev libxkbcommon-x11-dev libwayland-dev \
  libgl1-mesa-dev libegl1-mesa-dev libgtk-3-dev \
  libudev-dev
```

## macOS

下载得到的是 `.zip`，里面是 `meatshell.app` 应用程序包：

```bash
# 解压（aarch64 = Apple 芯片，x86_64 = Intel）
unzip meatshell-*-macos-*.zip

# 移到「应用程序」（可选，留在原地也行）
mv meatshell.app /Applications/

# 去掉「未签名应用」的隔离属性，否则会提示「meatshell 已损坏，无法打开」
xattr -dr com.apple.quarantine /Applications/meatshell.app

# 打开（或在「访达」里双击）
open /Applications/meatshell.app
```

:::tip 提示
若未移到 `/Applications`，把上面两条路径换成 `.app` 实际所在位置（如 `~/Downloads/meatshell.app`）即可。
:::

## 夸克网盘

适合国内网络环境的备用下载渠道，转存后随时取用。

<DownloadCard icon="quark" href="https://pan.quark.cn/s/abee853b96ac" title="夸克网盘" sub="官方备份渠道 · 无需 GitHub 即可获取" />

## 蓝奏云

蓝奏云下载渠道。
