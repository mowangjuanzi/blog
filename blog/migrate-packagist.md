---
date: 2019-11-24
---
# 依托 Illuminate 组件实现数据库迁移（后续）

上一篇 [依托 Illuminate 组件实现数据库迁移](/blog/use-migration-with-illuminate) 是在项目中手动引入 illuminate 组件。之后我把这套迁移功能独立出来，提交到了 [GitHub](https://github.com/mowangjuanzi/migrate)，并发布到 [Packagist](https://packagist.org/packages/wowangjuanzi/migrate)。

## 创建项目

```bash
composer create-project wowangjuanzi/migrate
```

项目主要目录：

```bash
./migrate/
├── README.md
├── artisan -> console.php
├── composer.json
├── composer.lock
├── config
│   ├── app.php
│   └── database.php
├── console.php
├── database
│   └── migrations
└── helper.php
```

- `config/app.php`：运行环境配置
- `config/database.php`：数据库连接配置
- `console.php`：自定义命令入口，`artisan` 是指向它的软链接
- `.env`：与 Laravel 相同的环境变量配置

`.env` 示例：

```ini
APP_NAME=Migrate
APP_ENV=local

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=root
DB_PASSWORD=
```

## 使用

查看可用命令：

```bash
php artisan
```

常用命令：

```bash
php artisan make:migration create_users_table  # 创建迁移文件
php artisan migrate                            # 执行迁移
php artisan migrate:rollback                   # 回滚
php artisan migrate:reset                      # 回滚全部
php artisan migrate:fresh                      # 重建
php artisan migrate:refresh                    # 重置并重新执行
```

用法与 Laravel 的数据库迁移一致，可参考 [Laravel 数据库迁移文档](https://laravel.com/docs/migrations)。
