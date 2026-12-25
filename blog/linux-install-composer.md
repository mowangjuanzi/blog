---
date: 2017-11-17
---
# Linux 下安装 Composer

## 前置

使用 Composer 需要先安装 PHP，并确保 `openssl`、`zlib` 等常用扩展可用。

## 项目内安装

在项目根目录执行：

```bash
wget https://getcomposer.org/download/latest-stable/composer.phar
php composer.phar
```

## 全局手动安装

将文件下载到 `/usr/local/bin` 并命名为 `composer`：

```bash
sudo wget -O /usr/local/bin/composer https://getcomposer.org/download/latest-stable/composer.phar
```

添加执行权限：

```bash
sudo chmod +x /usr/local/bin/composer
```

验证安装：

```bash
composer -V
```

## 系统包管理安装

不太推荐通过系统包管理器安装。使用系统自带的 PHP 时，Composer 依赖的扩展不容易与项目使用的 PHP 版本保持一致。

如果确实需要，可以执行：

CentOS/Rocky/RedHat：

```bash
sudo dnf install composer
```

Debian/Ubuntu：

```bash
sudo apt install composer
```

## 升级

手动安装的 Composer 可以执行：

```bash
sudo composer self-update
```

通过包管理器安装的 Composer 需要随系统包更新，不支持 `self-update`。

## 修改镜像

全局设置腾讯云镜像：

```bash
composer config -g repo.packagist composer https://mirrors.tencent.com/composer/
```

全局设置阿里云镜像：

```bash
composer config -g repo.packagist composer https://mirrors.aliyun.com/composer/
```

全局取消镜像：

```bash
composer config -g --unset repos.packagist
```

项目内设置腾讯云镜像：

```bash
composer config repo.packagist composer https://mirrors.tencent.com/composer/
```

项目内设置阿里云镜像：

```bash
composer config repo.packagist composer https://mirrors.aliyun.com/composer/
```

项目内取消镜像：

```bash
composer config --unset repos.packagist
```

## 常见问题

- 报错 `phar "/usr/local/bin/composer" has a broken signature`：

```text
PHP Fatal error:  Uncaught exception 'PharException' with message 'phar "/usr/local/bin/composer" has a broken signature' in /usr/local/bin/composer:23
Stack trace:
#0 /usr/local/bin/composer(23): Phar::mapPhar('composer.phar')
#1 {main}
  thrown in /usr/local/bin/composer on line 23
```

重新删除文件并安装即可。

- 缺少 `openssl` 扩展：

```text
The openssl extension is missing, which means that secure HTTPS transfers are impossible.
If possible you should enable it or recompile php with --with-openssl
```

安装或启用 PHP 的 `openssl` 扩展。

- 缺少 `zlib` 扩展：

```text
The zlib extension is not loaded, this can slow down Composer a lot.
If possible, install it or recompile php with --with-zlib
```

安装或启用 PHP 的 `zlib` 扩展。
