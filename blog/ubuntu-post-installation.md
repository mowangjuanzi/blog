---
date: 2022-03-13
---
# Ubuntu 安装后常用配置

## sudo 免密码

参考 [sudo 免密码](/blog/sudo-password-free)。

## 安装 VS Code

> 参考：https://code.visualstudio.com/docs/setup/linux

添加微软签名密钥和软件源：

```bash
sudo apt install wget gpg apt-transport-https
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > microsoft.gpg
sudo install -D -o root -g root -m 644 microsoft.gpg /etc/apt/keyrings/microsoft.gpg
sudo sh -c 'echo "deb [arch=amd64,arm64,armhf signed-by=/etc/apt/keyrings/microsoft.gpg] https://packages.microsoft.com/repos/code stable main" > /etc/apt/sources.list.d/vscode.list'
rm -f microsoft.gpg
```

安装：

```bash
sudo apt update
sudo apt install code
```

## 安装 Microsoft Edge

使用与 VS Code 相同的微软签名密钥：

```bash
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > microsoft.gpg
sudo install -D -o root -g root -m 644 microsoft.gpg /etc/apt/keyrings/microsoft.gpg
sudo sh -c 'echo "deb [arch=amd64 signed-by=/etc/apt/keyrings/microsoft.gpg] https://packages.microsoft.com/repos/edge stable main" > /etc/apt/sources.list.d/microsoft-edge.list'
rm -f microsoft.gpg
sudo apt update
sudo apt install microsoft-edge-stable
```

## 安装 Git

参考 [Git 基础用法](/blog/git-basic-usage)。

## 常用软件

- 邮件客户端 Thunderbird：

```bash
sudo apt install thunderbird thunderbird-locale-zh-hans
```

- 笔记软件 [Simplenote](https://simplenote.com/)：下载 AppImage 后赋予执行权限即可运行，缺少 FUSE 依赖时参考 [Ubuntu 运行 AppImage](/blog/ubuntu-appimage-fuse)。

## 小技巧

- 终端临时切换语言：

```bash
locale -a                 # 查看已安装的语言
export LANG=en_US.UTF-8   # 临时设置当前终端语言
```

- 修复 apt 文件冲突错误

当 `apt` 提示类似 `试图覆盖 ...，它同时被包含于软件包 ...` 的文件冲突时，先用 `dpkg --purge` 卸载冲突的旧包（如果被其他包依赖，需要先卸载依赖它的包），再重新修复：

```bash
sudo dpkg --purge <冲突的包>
sudo apt --fix-broken install
```
