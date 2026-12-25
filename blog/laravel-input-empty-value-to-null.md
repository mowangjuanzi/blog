---
date: 2018-09-08
---
# Laravel 中表单空值被转换为 null 的解决方案

## 问题

Laravel 默认会通过全局中间件 `ConvertEmptyStringsToNull` 将空字符串转换为 `null`：

```php
namespace Illuminate\Foundation\Http\Middleware;

class ConvertEmptyStringsToNull extends TransformsRequest
{
    protected function transform($key, $value)
    {
        return is_string($value) && $value === '' ? null : $value;
    }
}
```

这会导致表单提交的空字符串字段在控制器中变成 `null`。如果某些字段需要保留空字符串，可以按以下方式处理。

## 方法一：自定义中间件

创建中间件，排除不需要转换的字段：

```php
// app/Http/Middleware/AllowEmptyStrings.php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\TransformsRequest;

class AllowEmptyStrings extends TransformsRequest
{
    protected function transform($key, $value)
    {
        if (is_string($value) && ! in_array($key, ['title', 'introduction'], true)) {
            return $value === '' ? null : $value;
        }

        return $value;
    }
}
```

在 `app/Http/Kernel.php` 中替换默认中间件：

```php
protected $middleware = [
    \App\Http\Middleware\CheckForMaintenanceMode::class,
    \Illuminate\Foundation\Http\Middleware\ValidatePostSize::class,
    \App\Http\Middleware\TrimStrings::class,
    // \Illuminate\Foundation\Http\Middleware\ConvertEmptyStringsToNull::class,
    \App\Http\Middleware\AllowEmptyStrings::class,
    \App\Http\Middleware\TrustProxies::class,
];
```

该中间件是全局生效的，影响范围较大。

## 方法二：在控制器中显式转换

更推荐在需要的字段上显式转换：

```php
public function save(Request $request)
{
    $store = new Store();
    $store->title = strval($request->input('title'));
    $store->address = strval($request->input('address'));
    $store->longitude = floatval($request->input('longitude'));
    $store->latitude = floatval($request->input('latitude'));
    $store->introduction = strval($request->input('introduction'));
    $store->text = strval($request->input('text'));
    $store->status = intval($request->input('status'));
    $store->save();
}
```

## 参考

- [How to ignore specific attributes in Laravel's ConvertEmptyStringsToNull?](https://stackoverflow.com/questions/46244438/how-to-ignore-specific-attributes-in-laravels-convertemptystringstonull)
