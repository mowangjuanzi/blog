---
date: 2018-02-03
---
# 使用 awk 批量重命名文件

例如要把目录下所有 `.class.php` 文件改名为 `.php`，可以先输出 `mv` 命令确认：

```bash
find ./thinkphp -name '*.class.php' | awk -F 'class.' '{print "mv \"" $0 "\" \"" $1 $2 "\""}'
```

`-F 'class.'` 指定分隔符，`$0` 是完整路径，`$1` 是 `class.` 之前的部分，`$2` 是 `class.` 之后的部分。拼接后的新文件名即以 `.php` 结尾。

确认输出无误后再交给 shell 执行：

```bash
find ./thinkphp -name '*.class.php' | awk -F 'class.' '{print "mv \"" $0 "\" \"" $1 $2 "\""}' | sh
```

路径中包含空格或特殊字符时，输出 `mv` 命令时给源路径和目标路径加上引号，避免被拆分成多个参数。

## 参考

- [Linux 三剑客之 awk 命令](https://www.cnblogs.com/ginvip/p/6352157.html)
