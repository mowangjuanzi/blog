---
date: 2018-09-18
---
# Laravel 中 DB_TIMEZONE 的坑

## 背景

一次上线后，按日期查询数据的 SQL 在生产环境查不到结果，开发环境却正常。查询语句大致如下：

```php
$time = date('Ymd');
$pdo = new PDO('mysql:host=127.0.0.1;dbname=test', 'user', 'password');
$data = $pdo->query("select * from table where date_format(from_unixtime(addtime), '%Y%m%d') = '{$time}'");
```

排查后发现，直接使用 PDO 查询 `now()` 时没有问题，问题出在框架的数据库连接配置。

## 原因

框架在建立 MySQL 连接时会调用 `configureTimezone`：

```php
// vendor/illuminate/database/Connectors/MySqlConnector.php
protected function configureTimezone($connection, array $config)
{
    if (isset($config['timezone'])) {
        $connection->prepare('set time_zone="' . $config['timezone'] . '"')->execute();
    }
}
```

而数据库配置中设置了：

```php
// config/database.php
'mysql' => [
    'timezone' => env('DB_TIMEZONE', '+00:00'),
],
```

连接时执行了 `set time_zone="+00:00"`，导致 `now()` 返回 UTC 时间。白天时与北京时间的日期一致，问题不明显；到了凌晨，UTC 日期仍停留在前一天，查询当天的数据自然查不到。

## 解决

将 `DB_TIMEZONE` 设置为 `+08:00`，或删除该配置使用数据库服务端时区：

```env
DB_TIMEZONE=+08:00
```

也可以验证连接使用的时区：

```php
Route::get('/test', function () {
    return DB::select('select now() as now');
});
```

## 总结

框架的默认配置可能影响业务逻辑，排查问题时要结合框架源码确认实际执行的 SQL。
