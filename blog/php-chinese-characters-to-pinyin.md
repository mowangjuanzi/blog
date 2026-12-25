---
date: 2018-10-08
---
# PHP 汉字转拼音

如果对多音字要求不高，可以使用 `Transliterator` 将汉字转为拼音：

```php
$id = 'Any-Latin; NFD; [:Nonspacing Mark:] Remove; NFC; [:Punctuation:] Remove; Lower();';
$transliterator = Transliterator::create($id);

$string = '我是中国人';
echo $transliterator->transliterate($string); // wo shi zhong guo ren
```

要求 PHP 已安装 `intl` 扩展。该方式依赖 ICU 的转写规则，多音字和特殊词组的准确性有限，复杂场景建议使用专门的拼音库。

## 参考

- [ICU：Transforms](https://unicode-org.github.io/icu/userguide/transforms/general/)
