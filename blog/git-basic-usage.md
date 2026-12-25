---
date: 2021-11-21
---
# Git 基础用法

## 安装

```bash
sudo apt install git
```

如需更新版本，可以通过官方 PPA 安装：

```bash
sudo add-apt-repository ppa:git-core/ppa
sudo apt install git
```

## 配置 SSH 密钥

拉取私有仓库或推送代码时，推荐使用 SSH 密钥，而不是在 URL 中填写账号密码。

生成密钥（按提示一路回车即可）：

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

查看公钥：

```bash
cat ~/.ssh/id_ed25519.pub
```

将输出的内容添加到 [GitHub](https://github.com/settings/keys) 或 [Gitee](https://gitee.com/profile/sshkeys)。

## 设置用户名和邮箱

全局设置：

```bash
git config --global user.name "your name"
git config --global user.email "your email"
```

只对当前项目生效（在项目根目录执行）：

```bash
git config user.name "your name"
git config user.email "your email"
```

## 常用配置

以下命令都有全局（`--global`）和仅当前项目两种写法，按需选择一种。

- 关闭换行符转换

```bash
git config --global core.autocrlf false
```

- 忽略文件权限变更

```bash
git config --global core.filemode false
```

- 修改默认编辑器为 vim

```bash
git config --global core.editor vim
```

- 设置全局 `.gitignore`

```bash
echo -e "/.idea/\n/.vscode/" > ~/.gitignore_global
git config --global core.excludesfile ~/.gitignore_global
```

## 常用命令

- 只从 Git 跟踪中删除文件，保留本地文件

```bash
git rm --cached FILENAME
```

- 查看两个提交的差异

```bash
git diff commit_id commit_id
```

- 查看两个提交中某个文件的差异

```bash
git diff commit_id commit_id FILENAME
```

- 清理远程已删除的分支引用

```bash
git remote prune origin
```

- 创建空分支

```bash
git switch --orphan <new-branch>
```

- 查看 Git 版本

```bash
git --version
```
