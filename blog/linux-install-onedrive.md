---
date: 2021-10-20
---
# Ubuntu 支持 OneDrive

> 本文以 Ubuntu 24.04 为例，其他版本将命令中的 `xUbuntu_24.04` 替换为对应版本号即可。

## 简介

使用的是 [abraunegg/onedrive](https://github.com/abraunegg/onedrive)。该客户端没有 GUI，只能在命令行操作。

## 安装

添加软件源：

```bash
wget -qO - https://download.opensuse.org/repositories/home:/npreining:/debian-ubuntu-onedrive/xUbuntu_24.04/Release.key | gpg --dearmor | sudo tee /usr/share/keyrings/obs-onedrive.gpg > /dev/null
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/obs-onedrive.gpg] https://download.opensuse.org/repositories/home:/npreining:/debian-ubuntu-onedrive/xUbuntu_24.04/ ./" | sudo tee /etc/apt/sources.list.d/onedrive.list
```

安装：

```bash
sudo apt update
sudo apt install onedrive
```

## 授权登录

执行 `onedrive` 命令：

```bash
$ onedrive
Authorize this app visiting:

https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=22c49a0d-d21c-4792-aed1-8f163c982546&scope=Files.ReadWrite%20Files.ReadWrite.all%20Sites.ReadWrite.all%20offline_access&response_type=code&redirect_uri=https://login.microsoftonline.com/common/oauth2/nativeclient

Enter the response uri:
```

在浏览器中打开给出的 URL，按提示登录并授权。授权后浏览器会跳转到一个空白页，复制地址栏中的完整 URL：

```text
https://login.microsoftonline.com/common/oauth2/nativeclient?code=<redacted>
```

将 URL 粘贴到命令行中回车即可完成授权。

## 配置

下载默认配置文件：

```bash
wget https://raw.githubusercontent.com/abraunegg/onedrive/master/config -O ~/.config/onedrive/config
```

查看当前配置：

```bash
$ onedrive --display-config
onedrive version                       = v2.4.10-1
Config path                            = /home/<user>/.config/onedrive
Config file found in config path       = false
Config option 'check_nosync'           = false
Config option 'sync_dir'               = /home/<user>/OneDrive
Config option 'skip_dir'               =
Config option 'skip_file'              = ~*|.~*|*.tmp
Config option 'skip_dotfiles'          = false
Config option 'skip_symlinks'          = false
Config option 'monitor_interval'       = 300
Config option 'min_notify_changes'     = 5
Config option 'log_dir'                = /var/log/onedrive/
Config option 'classify_as_big_delete' = 1000
Config option 'upload_only'            = false
Config option 'no_remote_delete'       = false
Config option 'remove_source_files'    = false
Config option 'sync_root_files'        = false
Selective sync 'sync_list' configured  = false
Business Shared Folders configured     = false
```

各参数含义可参考 [Configuration](https://github.com/abraunegg/onedrive/blob/master/docs/USAGE.md#configuration)，修改 `~/.config/onedrive/config` 即可。

## 服务

设置开机启动并启动：

```bash
sudo systemctl --user enable onedrive
systemctl --user start onedrive
```

## 修改密码后重新授权

修改 OneDrive 密码后，客户端无法继续同步，会提示：

```text
ERROR: OneDrive returned a 'HTTP 401 Unauthorized' - Cannot Initialize Sync Engine
```

重新授权步骤：

1. 停止正在运行的客户端或服务。
2. 执行 `onedrive --logout` 清理旧授权，并按提示重新授权。
3. 重新运行客户端或重启服务。

## Windows 与 Linux 共用目录

Windows 默认按需下载，未下载到本地的文件在 Linux 下无法使用。需要将 Windows 端设置为「始终保留在此设备上」，让文件完整下载到本地。

## 参考

- [abraunegg/onedrive](https://github.com/abraunegg/onedrive)
- [安装文档](https://github.com/abraunegg/onedrive/blob/master/docs/INSTALL.md)
- [配置与使用文档](https://github.com/abraunegg/onedrive/blob/master/docs/USAGE.md)
