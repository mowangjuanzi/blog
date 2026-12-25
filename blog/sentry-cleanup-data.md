---
date: 2022-01-20
---
# Sentry 磁盘占用清理

自建的 Sentry 服务运行久了之后，磁盘占用会明显上升。本文记录一次排查和清理过程。

## 排查

查看服务器磁盘占用：

```bash
df -h
```

确认主要是 Docker 占用：

```bash
docker system df
```

再查看本地数据卷的大小：

```bash
du -s /var/lib/docker/volumes/* | sort -nr
```

其中 `sentry-postgres` 和 `sentry-data` 两个数据卷占了大头，需要清理 Sentry 的历史数据。

## 清理历史数据

进入 Sentry 的 worker 容器：

```bash
docker ps | grep worker
docker exec -it <worker容器名> /bin/bash
```

查看清理命令的帮助：

```bash
sentry cleanup --help
```

`--days` 指定保留天数，默认 30 天。例如删除 60 天前的数据：

```bash
sentry cleanup --days 60
```

数据量大时命令会执行很久，终端断开后进程也会跟着退出，建议在 `screen` 中执行。

## 使用 screen 后台执行

安装 screen：

```bash
sudo apt install screen
```

开启一个会话：

```bash
screen -S sentryClean
```

在会话中执行清理命令：

```bash
sentry cleanup --days 60
```

按 `Ctrl + A`，再按 `D` 分离会话，任务会继续在后台运行。需要查看进度时再连接回去：

```bash
screen -r sentryClean
```
