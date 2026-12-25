---
date: 2019-02-17
---
# Nginx 自定义日志记录请求时间

## 前言

统计接口响应时间时，可以在 PHP 入口和出口分别记录时间差，但需要修改业务代码。使用 Nginx 自带的 `$request_time` 只需修改配置即可实现。

## 定义日志格式

在 `/etc/nginx/nginx.conf` 的 `http` 块中定义日志格式：

```nginx
http {
    log_format statistics_time "$request $request_time";
}
```

说明：

- `log_format`：定义 Nginx 日志格式的指令。
- `statistics_time`：自定义的日志格式名称。
- `$request`：请求的 URI 和 HTTP 协议，如 `GET /article-10000.html HTTP/1.1`。
- `$request_time`：Nginx 处理请求的总耗时，单位为秒，精确到毫秒，如 `0.205`。

## 配置访问日志

在对应的 `server` 块中增加一条带自定义格式的访问日志：

```nginx
server {
    # 其他配置...

    access_log /var/log/nginx/access.log;
    access_log /var/log/nginx/time.log statistics_time;

    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/run/php/php-fpm.sock;
    }
}
```

`access_log` 可以配置多条，一条记录常规访问日志，另一条按自定义格式记录请求耗时。配置完成后重载 Nginx：

```bash
sudo nginx -t && sudo nginx -s reload
```

日志示例：

```log
GET / HTTP/1.1 0.037
POST /ajax.php HTTP/1.1 0.012
POST /navigation.php?ajax_request=1 HTTP/1.1 0.018
GET /favicon.ico HTTP/1.1 0.000
```

## 按天拆分日志

在 `server` 块中通过 `$time_iso8601` 提取日期：

```nginx
server {
    if ($time_iso8601 ~ "^(\d{4})-(\d{2})-(\d{2})") {
        set $date $1$2$3;
    }

    access_log /var/log/nginx/time_$date.log statistics_time;
}
```

如果重载后没有生成日志，查看 `error.log`：

```log
open() "/var/log/nginx/time_20190217.log" failed (13: Permission denied) while logging request
```

说明 Nginx 的运行用户没有该目录的写权限。Ubuntu 下 Nginx 默认以 `www-data` 运行，需要赋予目录写权限：

```bash
sudo chown -R www-data /var/log/nginx
```

如果 Nginx 运行用户是 `www`，将命令中的用户替换为 `www`。

## 参考

- [Nginx 官方文档：ngx_http_log_module](http://nginx.org/en/docs/http/ngx_http_log_module.html)
- [Nginx 按天生成日志文件的简易配置](http://wfsovereign.github.io/2018/05/10/NGINX%E6%8C%89%E5%A4%A9%E7%94%9F%E6%88%90%E6%97%A5%E5%BF%97%E6%96%87%E4%BB%B6%E7%9A%84%E7%AE%80%E6%98%93%E9%85%8D%E7%BD%AE/)
