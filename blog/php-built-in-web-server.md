---
date: 2019-05-18
---
# PHP 之内置 Web 服务器

PHP 从 5.4 开始，就提供了一个内置的 web 服务器。

它主要用于本地开发，不能用于线上环境。下面介绍一下这个工具如何使用。

## 基础应用

首先我们假定项目目录是 `/home/baoguoxiao/www/php/demo`，外界可访问的目录是 `/home/baoguoxiao/www/php/demo/public`。然后访问的端口是 `8000`，入口文件是 `index.php` 和 `index.html`。那么我们可以执行如下命令：

```bash
cd /home/baoguoxiao/www/php/demo/public
php -S localhost:8000
```

然后这个时候就可以正常访问了。

那么现在有个问题，就是难道每次必须要进入 `public` 文件夹才能启动 web 服务器吗，其实我们可以指定根目录的，那么可以使用如下命令：

```bash
cd /home/baoguoxiao/www/php/demo
php -S localhost:8000 -t public/
```

那么现在有一个问题就是说，如果我们使用了单入口，而且还使用了 PATHINFO 模式。那么上面的可能就有问题了。

对此，我们可以使用如下方案：

```bash
cd /home/baoguoxiao/www/php/demo/public
php -S localhost:8000 ../router.php
```

router.php 文件的代码

```php
/**
 * 对 URL 进行解析，并获取请求的文件名
 */
$uri = urldecode(parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH));

/**
 * 判断是否存在该文件，如果不存在，则直接继续加载入口文件
 */
if ($uri !== "/" && file_exists(__DIR__ . "/public$uri")) {
    return false;
}

/**
 * 加载入口文件
 */
require_once __DIR__ . "/public/index.php";
```

通过这个路由文件，我们就可以支持目前常用的开发情况了。

## 参考

- [PHP: 内置Web Server - Manual ](https://www.php.net/manual/zh/features.commandline.webserver.php)
