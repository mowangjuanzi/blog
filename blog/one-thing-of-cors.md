---
date: 2020-02-08
---
# CORS 的一点事

## 背景

项目里前端使用 `m` 域名访问，接口使用 `api` 域名。调试时发现接口每次请求都会发送两次：第一次是 `OPTIONS` 预检请求，第二次才是真正的业务请求。

## 原因

接口使用 JWT 做鉴权，Token 放在请求头 `Authorization` 中。这不符合 CORS「简单请求」的规则，浏览器会先发送预检请求确认服务端是否允许。

简单请求与预检请求的区别可以参考：

- [MDN：简单请求](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CORS#简单请求)
- [MDN：预检请求](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CORS#预检请求)

## 解决方案

### 通过 Nginx 统一处理 CORS

在 PHP 层处理 CORS 容易遗漏，推荐在 Nginx 层统一配置：

```nginx
server {
    set $allow_origin "";
    if ( $http_origin ~ '^https?://m(\.(dev|test))?\.example\.com$' ) {
        set $allow_origin $http_origin;
    }

    location / {
        add_header 'Access-Control-Allow-Origin' $allow_origin always;
        add_header 'Access-Control-Allow-Credentials' 'true' always;
        add_header 'Access-Control-Allow-Methods' 'GET,POST,PUT,DELETE,OPTIONS' always;
        add_header 'Access-Control-Allow-Headers' 'Authorization,Content-Type,Accept,Origin,X-Requested-With' always;
        add_header 'Access-Control-Max-Age' '1728000' always;

        if ($request_method = 'OPTIONS') {
            return 204;
        }
    }
}
```

注意 `Access-Control-Allow-Headers` 需要包含实际使用的 `Authorization`，`Access-Control-Allow-Origin` 在多域名场景下应返回匹配到的具体 Origin，而不是 `*`。

## 参考

- [MDN：跨源资源共享（CORS）](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CORS)
- [阮一峰：跨域资源共享 CORS 详解](https://www.ruanyifeng.com/blog/2016/04/cors.html)
