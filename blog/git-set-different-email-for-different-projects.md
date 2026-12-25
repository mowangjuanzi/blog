---
date: 2018-07-01
---
# Git 为不同的项目设置不同的邮箱

使用 Git 开发时，经常遇到个人项目和公司项目在同一台机器上的情况。公司分配了邮箱，个人项目则希望使用自己的邮箱。如果全局配置了邮箱，就容易出现邮箱混用。

比如之前的全局配置：

```bash
git config --global user.name "aaa"
git config --global user.email "a@b.com"
```

这样所有仓库都会使用同一个邮箱。

如果只想为当前项目设置不同的用户信息，去掉 `--global` 即可，配置会写入当前仓库的 `.git/config`：

```bash
git config user.name "aaa"
git config user.email "a@b.com"
```

查看当前仓库生效的配置：

```bash
git config --list --show-origin
```
