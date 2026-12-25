---
date: 2019-07-12
---
# Lumen 实现 SQL 监听

之前把 `Lumen` 从 5.6 升级到 5.7 后，发现 `laravel-sql-logger` 包不能正常记录日志了。排查后确认是 Lumen 没有为 `DB` 注入事件调度器，导致无法监听 SQL 执行事件。

临时解决办法是在注册服务前手动设置事件调度器：

```php
// file: bootstrap/app.php
$app["db"]->connection()->setEventDispatcher($app["events"]);
$app->register(Mnabialek\LaravelSqlLogger\Providers\ServiceProvider::class);
```

不过更值得研究的是如何自己实现 SQL 监听。

## Laravel 中的方式

在 Laravel 中非常简单，只需在 `AppServiceProvider::boot` 中监听事件：

```php
use Illuminate\Support\Facades\DB;

DB::listen(function ($query) {
    // $query->sql
    // $query->bindings
    // $query->time
});
```

但 Lumen 中没有这个方法，需要自己定义监听器和事件注册。

## 创建监听器

创建 `app/Listeners/QueryListener.php`：

```php
<?php

namespace App\Listeners;

use Illuminate\Database\Events\QueryExecuted;

class QueryListener
{
    public function handle(QueryExecuted $event)
    {
        dd($event); // 首先打印事件，确认监听生效
    }
}
```

在 `app/Providers/EventServiceProvider.php` 中注册监听关系：

```php
<?php

namespace App\Providers;

use App\Listeners\QueryListener;
use Illuminate\Database\Events\QueryExecuted;
use Laravel\Lumen\Providers\EventServiceProvider as ServiceProvider;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        QueryExecuted::class => [
            QueryListener::class,
        ],
    ];
}
```

并在 `bootstrap/app.php` 中启用该服务提供者（取消这一行的注释）：

```php
$app->register(App\Providers\EventServiceProvider::class);
```

## 测试

创建一个控制器 `app/Http/Controllers/UserController.php`：

```php
<?php

namespace App\Http\Controllers;

use App\User;

class UserController extends Controller
{
    public function one()
    {
        return User::where("id", 1)->first();
    }
}
```

定义路由 `routes/web.php`：

```php
$router->get('/one', "UserController@one");
```

配置好数据库连接并开启 DB 功能后访问 `/one`，即可看到控制台输出的 `QueryExecuted` 对象：

```php
QueryExecuted {#65 ▼
  +sql: "select * from `users` where `id` = ? limit 1"
  +bindings: array:1 [▶]
  +time: 2.06
  +connection: MySqlConnection {#66 ▶}
  +connectionName: "mysql"
}
```

## 写入独立日志文件

把 SQL 写入错误日志会和报错混在一起，不方便查看，可以改为写入按日期命名的独立文件，并只在本地环境启用：

```php
<?php

namespace App\Listeners;

use Illuminate\Database\Events\QueryExecuted;

class QueryListener
{
    /**
     * 写入的文件路径
     * @var string
     */
    protected $writeFile;

    public function __construct()
    {
        $this->writeFile = storage_path() . DIRECTORY_SEPARATOR . "logs" . DIRECTORY_SEPARATOR . "sql-" . date("Ymd") . ".log";
    }

    public function handle(QueryExecuted $event)
    {
        $index = 0;
        $sql = preg_replace_callback('/\?/', function () use ($event, &$index) {
            $value = $event->bindings[$index++];

            if ($value === null) {
                return 'NULL';
            }

            return is_numeric($value) ? (string) $value : "'" . addslashes($value) . "'";
        }, $event->sql);

        file_put_contents($this->writeFile, "query: {$sql} time: {$event->time}ms" . PHP_EOL, FILE_APPEND);
    }
}
```

只在本地环境注册监听器：

```php
<?php

namespace App\Providers;

use App\Listeners\QueryListener;
use Illuminate\Database\Events\QueryExecuted;
use Laravel\Lumen\Providers\EventServiceProvider as ServiceProvider;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [];

    public function register()
    {
        if (env("APP_ENV") == "local") {
            $events = app('events');

            $events->listen(QueryExecuted::class, QueryListener::class);
        }
    }
}
```

到这里，SQL 监听功能就实现了。`laravel-sql-logger` 还能在日志中附带请求 URL、请求耗时等信息，有兴趣可以基于监听器自行扩展。
