---
date: 2022-04-12
---
# Redis 安装及其基础操作

下面介绍如何使用 apt 安装 Redis 官方源。

## 安装

安装证书：

```bash
curl -fsSL https://packages.redis.io/gpg | sudo gpg --dearmor -o /usr/share/keyrings/redis-archive-keyring.gpg
```

写入 apt 配置文件：

```bash
echo "deb [signed-by=/usr/share/keyrings/redis-archive-keyring.gpg] https://packages.redis.io/deb $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/redis.list
```

安装：

```bash
sudo apt update
sudo apt install redis
```

## 管理命令

```bash
sudo systemctl start redis-server     # 启动
sudo systemctl stop redis-server      # 停止
sudo systemctl restart redis-server   # 重启
sudo systemctl enable redis-server    # 设置开机启动
sudo systemctl disable redis-server   # 取消开机启动
sudo systemctl status redis-server    # 查看运行状态
```

## 目录

配置文件：`/etc/redis/redis.conf`

日志文件：`/var/log/redis/redis-server.log`

PID 文件：`/run/redis/redis-server.pid`

数据目录：`/var/lib/redis`

## GUI 推荐

推荐 [RESP.app](https://resp.app/)，在 Linux 上免费，其他平台需要付费。

## 不停机升级 Redis

> 云 Redis 一般由服务商提供升级能力，以下方法适用于自建 Redis。

1. 将新的 Redis 实例设置为当前实例的副本。需要一台额外的服务器；如果只有一台服务器，需要保证内存足够同时运行两个实例。
2. 单台服务器部署时，副本需要使用不同的端口启动。
3. 等待复制初始化同步完成，检查副本日志确认。
4. 使用 [`INFO`](https://redis.io/commands/info) 确认主从的 key 数量一致，并用 `redis-cli` 验证副本可以正常响应命令。
5. 执行 `CONFIG SET replica-read-only no`，允许向副本写入。
6. 使用 `CLIENT PAUSE` 暂停写入，并将客户端切换到新实例。
7. 确认旧主库不再有查询（可用 `MONITOR` 检查）后，执行 `REPLICAOF NO ONE` 将副本提升为主库，然后关闭旧主库。

## redis-cli

`redis-cli` 是官方命令行工具，用于发送命令和查看响应。

连接远程 Redis：

```bash
redis-cli -h xxx -p 6379
```

- `-h`：远程地址，可以是域名或 IP，默认 `127.0.0.1`。
- `-p`：远程端口，默认 `6379`。
