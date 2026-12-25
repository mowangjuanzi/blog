---
date: 2021-10-30
---
# Ubuntu 安装 Docker

## 卸载旧版本

旧版本的包名为 `docker`、`docker.io` 或 `docker-engine`，如果已安装，先卸载它们：

```bash
sudo apt remove docker docker-engine docker.io containerd runc
```

如需同时清理已有的镜像、容器和数据卷：

```bash
sudo rm -rf /var/lib/docker
sudo rm -rf /var/lib/containerd
```

## 安装 Docker

添加 Docker 官方 GPG key：

```bash
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
```

添加稳定版软件源：

```bash
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
```

更新索引，并安装 Docker Engine 和 Compose 插件：

```bash
sudo apt-get update
sudo apt-get install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

运行 `hello-world` 镜像，确认 Docker Engine 安装正确：

```bash
sudo docker run hello-world
```

## 安装后设置

### 非 root 用户执行

创建 `docker` 用户组（如果提示已存在，忽略即可）：

```bash
sudo groupadd docker
```

将当前用户加入 `docker` 组：

```bash
sudo usermod -aG docker $USER
```

重新登录，或者执行以下命令使用户组变更生效：

```bash
newgrp docker
```

### 开机启动

Docker 默认已设置开机启动，如需禁用：

```bash
sudo systemctl disable docker.service
sudo systemctl disable containerd.service
```

Docker Compose 已作为插件随 Docker 一起安装，使用 `docker compose` 命令即可，不再需要单独下载 `docker-compose` 二进制文件。
