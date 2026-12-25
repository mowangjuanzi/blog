---
date: 2022-10-21
---
# Linux 下安装 MySQL

编译安装 MySQL 非常耗时，直接使用 MySQL 官方提供的 APT 源即可，基本可以秒装完成。

## 添加源

在 [MySQL APT 仓库下载页](https://dev.mysql.com/downloads/repo/apt/) 下载最新的 deb 包，然后执行：

```bash
sudo dpkg -i mysql-apt-config_*_all.deb
```

安装过程中会弹出配置界面，选择需要的 MySQL 版本，按提示确认即可。然后更新软件源：

```bash
sudo apt-get update
```

## 安装

```bash
sudo apt-get install mysql-server
```

安装过程中会提示设置 root 密码，并选择密码验证插件，按需选择即可。

## 开始/停止

查看运行状态：

```bash
sudo systemctl status mysql
```

其他管理命令：

```bash
sudo systemctl start mysql      # 启动
sudo systemctl stop mysql       # 停止
sudo systemctl reload mysql     # 重载配置
sudo systemctl enable mysql     # 设置开机启动
sudo systemctl disable mysql    # 取消开机启动
```

## 移除

```bash
sudo apt-get remove mysql-server
sudo apt-get autoremove
```

查看安装的相关组件：

```bash
dpkg -l | grep mysql | grep ii
```

## 目录结构

- 配置文件：`/etc/mysql`
- 二进制文件和库：`/usr/bin`、`/usr/sbin`
- 数据目录：`/var/lib/mysql`
