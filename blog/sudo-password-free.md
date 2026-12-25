---
date: 2018-07-14
---
# sudo 免密码

在 Ubuntu 中频繁使用 `sudo` 时每次输入密码比较麻烦，可以通过修改 sudoers 让指定用户或组免密码。

执行：

```bash
sudo visudo
```

找到下面这行：

```ini
%sudo   ALL=(ALL:ALL) ALL
```

在最后的 `ALL` 前加上 `NOPASSWD:`：

```ini
%sudo   ALL=(ALL:ALL) NOPASSWD:ALL
```

如果使用的是 nano，按 `Ctrl+X` 保存退出即可。

> 上述配置会让 `sudo` 组的所有用户都免密码。生产环境建议只对特定用户或命令放开，并放到 `/etc/sudoers.d/` 下的独立文件中管理。
