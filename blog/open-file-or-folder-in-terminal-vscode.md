---
date: 2018-11-16
---
# 在终端中使用 VS Code 打开文件或者文件夹

在终端中查找项目目录很方便，但要把目录在编辑器中打开则略微麻烦。VS Code 可以在 PATH 中安装 `code` 命令，直接在终端打开文件或目录。

## 安装 `code` 命令

打开 VS Code，按 `Shift + Command + P`（Windows/Linux 为 `Ctrl + Shift + P`）打开命令面板，执行 `Install 'code' command in PATH`。

## 使用

打开文件：

```bash
code /usr/local/etc/nginx/nginx.conf
```

打开当前目录：

```bash
code .
```

常用参数：

| 参数 | 说明 |
|:---:|:---:|
| `-h` / `--help` | 查看使用说明 |
| `-v` / `--version` | 查看 VS Code 版本 |
| `-n` / `--new-window` | 打开新窗口 |
| `-r` / `--reuse-window` | 复用最后活动的窗口 |
| `-g file:line:column` | 打开文件并定位到指定行和列 |
| `-d file1 file2` | 对比两个文件 |
| `-w` / `--wait` | 等待窗口关闭后再返回 |
| `--list-extensions` | 列出已安装的扩展 |
| `--install-extension <publisher.extension>` | 安装扩展 |
| `--uninstall-extension <publisher.extension>` | 卸载扩展 |

## 参考

- [VS Code 官方文档：命令行界面](https://code.visualstudio.com/docs/configure/command-line)
