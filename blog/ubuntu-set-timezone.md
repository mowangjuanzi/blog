---
date: 2018-05-17
---
# Ubuntu 修改时区

## 使用 timedatectl（推荐）

查看当前时区：

```bash
timedatectl
```

设置为上海时区：

```bash
sudo timedatectl set-timezone Asia/Shanghai
```

## 使用 tzselect

也可以执行 `sudo tzselect`，依次选择 Asia → China → Beijing Time，按提示确认后，将得到的时区写入系统配置：

```bash
sudo ln -sf /usr/share/zoneinfo/Asia/Shanghai /etc/localtime
```

如需查看当前时间：

```bash
date
```
