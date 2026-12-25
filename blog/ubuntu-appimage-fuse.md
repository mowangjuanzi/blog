---
date: 2022-07-14
---
# Ubuntu 运行 AppImage 提示缺少 libfuse2

运行 AppImage 时提示：

```bash
dlopen(): error loading libfuse.so.2

AppImages require FUSE to run.
You might still be able to extract the contents of this AppImage
if you run it with the --appimage-extract option.
```

安装 FUSE 2 运行时：

```bash
# Ubuntu 22.04
sudo apt install libfuse2

# Ubuntu 24.04
sudo apt install libfuse2t64
```

如果仍然无法运行，检查 `fuse` 模块是否已加载：

```bash
sudo modprobe fuse
```

不想安装 FUSE 时，也可以直接解压后运行：

```bash
./application.AppImage --appimage-extract
./squashfs-root/AppRun
```
