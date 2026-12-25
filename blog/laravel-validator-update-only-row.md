---
date: 2017-11-17
---
# Laravel Validator 更新时验证记录唯一的小技巧

新增文章时，表单验证通常会写：

```php
$this->validate($request, [
    'title' => 'required|unique:articles|max:255',
]);
```

更新时如果标题没有修改，`unique` 会查到当前记录本身，从而提示「该标题已经存在」。

## 使用 Rule::unique

推荐使用 `Rule::unique` 忽略当前记录：

```php
use Illuminate\Validation\Rule;

$id = (int) $request->input('id', 0);

$this->validate($request, [
    'title' => [
        'required',
        'max:255',
        Rule::unique('articles', 'title')->ignore($id),
    ],
]);
```

## 使用字符串规则

也可以使用 `unique:表名,字段名,忽略的值` 的写法：

```php
$id = (int) $request->input('id', 0);

$this->validate($request, [
    'title' => "required|unique:articles,title,{$id}|max:255",
]);
```

> 注意：`unique:articles,title,{$id}` 中的第二个参数是 `title`，不是 `id`。第二个参数表示要检查唯一性的字段，第三个参数才是需要忽略的主键值。
