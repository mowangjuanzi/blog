---
date: 2022-02-15
---
# MySQL 重置密码

> 参考文档：[B.3.3.2 How to Reset the Root Password](https://dev.mysql.com/doc/refman/8.0/en/resetting-permissions.html)
>
> 以下以 macOS + Homebrew 安装的 MySQL 8.0 为例。

## 停止服务

```bash
brew services stop mysql
```

如果安装的是指定版本（如 `mysql@5.7`），将服务名替换为对应版本：

```bash
brew services stop mysql@5.7
```

## 启动并重置密码

创建初始化文件 `/tmp/mysql-init`，写入新密码：

```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY 'MyNewPass';
```

`--init-file` 用于指定启动时执行的 SQL。结合 Homebrew 的 MySQL 数据目录，前台启动 MySQL：

```bash
mysqld --init-file=/tmp/mysql-init --datadir="$(brew --prefix)/var/mysql"
```

启动成功后按 `Ctrl+C` 停止，并删除初始化文件：

```bash
rm /tmp/mysql-init
```

## 恢复服务

```bash
brew services start mysql
```

然后使用新密码登录：

```bash
mysql -u root -p
```
