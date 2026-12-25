---
date: 2021-11-06
---
# Ubuntu 安装 Nginx

使用 apt 安装 nginx，方便快捷，省去了自行编译的麻烦。

## 安装

导入官方签名密钥：

```bash
curl https://nginx.org/keys/nginx_signing.key | gpg --dearmor | sudo tee /usr/share/keyrings/nginx-archive-keyring.gpg >/dev/null
```

添加软件源：

```bash
echo "deb [signed-by=/usr/share/keyrings/nginx-archive-keyring.gpg arch=amd64] http://nginx.org/packages/mainline/ubuntu $(lsb_release -cs) nginx" | sudo tee /etc/apt/sources.list.d/nginx.list
```

更新索引并安装：

```bash
sudo apt update
sudo apt install nginx
```

## 管理命令

```bash
sudo systemctl start nginx    # 启动
sudo systemctl stop nginx     # 停止
sudo systemctl restart nginx  # 重启
sudo systemctl status nginx   # 状态
```

Nginx 默认开机启动，如需关闭：

```bash
sudo systemctl disable nginx
```

## 用户权限

nginx.org 软件源安装的 Nginx 默认用户和用户组为 `nginx`。与 PHP-FPM 配合使用时，通常需要改为 `www-data`。

编辑 `/etc/nginx/nginx.conf`：

```nginx
user  www-data;
worker_processes  auto;
```

重启 Nginx：

```bash
sudo systemctl restart nginx
```

同时修正日志目录权限：

```bash
sudo chown www-data:www-data /var/log/nginx/*
```
