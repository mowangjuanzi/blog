---
date: 2017-11-17
---
# Redis 的 GEO 特性

Redis 从 3.2 版本开始提供地理位置计算功能。本文示例基于 Redis 7.x。

## 添加和获取位置

### GEOADD

经纬度要求：

- 有效经度：`-180` 到 `180` 度
- 有效纬度：`-85.05112878` 到 `85.05112878` 度

超出范围会返回错误。命令格式：

```shell
GEOADD location-set longitude latitude name [longitude latitude name ...]
```

其中 `location-set` 是集合名称，`longitude`、`latitude` 和 `name` 分别是经度、纬度和位置名称。

添加单个位置：

```shell
127.0.0.1:6379> GEOADD subways 116.404269 39.906543 qianmen
(integer) 1
```

添加多个位置：

```shell
127.0.0.1:6379> GEOADD subways 116.409465 39.939578 nanluoguxiang 116.402549 39.944163 shichahai 116.315934 40.005471 yuanmingyuan 116.399279 40.007208 aolinpikegongyuan
(integer) 4
```

### GEOPOS

获取位置名称对应的经纬度：

```shell
GEOPOS location-set name [name ...]
```

例如获取圆明园和前门的经纬度：

```shell
127.0.0.1:6379> GEOPOS subways yuanmingyuan qianmen
1) 1) "116.31593316793441772"
   2) "40.00546983911101506"
2) 1) "116.40426903963088989"
   2) "39.90654220698316834"
```

## 计算两个点之间的距离

```shell
GEODIST location-set location-x location-y [unit]
```

可选参数 `unit` 指定距离单位：

- `m`：米
- `km`：千米
- `mi`：英里
- `ft`：英尺

例如计算奥林匹克公园与圆明园的距离：

```shell
127.0.0.1:6379> GEODIST subways yuanmingyuan aolinpikegongyuan
"7103.4924"
```

指定单位为千米：

```shell
127.0.0.1:6379> GEODIST subways yuanmingyuan aolinpikegongyuan km
"7.1035"
```

## 获取指定范围内的元素

Redis 6.2 起推荐使用 `GEOSEARCH`，旧的 `GEORADIUS` 和 `GEORADIUSBYMEMBER` 已标记为废弃。

按中心点经纬度查询：

```shell
GEOSEARCH location-set FROMLONLAT longitude latitude BYRADIUS radius m|km|ft|mi [WITHCOORD] [WITHDIST] [ASC|DESC] [COUNT count]
```

按集合中的成员作为中心点查询：

```shell
GEOSEARCH location-set FROMMEMBER member BYRADIUS radius m|km|ft|mi [WITHCOORD] [WITHDIST] [ASC|DESC] [COUNT count]
```

参数说明：

- `BYRADIUS`：按半径查询（也可使用 `BYBOX` 按矩形查询）。
- `WITHCOORD`：返回匹配位置的经纬度。
- `WITHDIST`：返回匹配位置与中心点的距离。
- `ASC` / `DESC`：按距离从近到远 / 从远到近排序，默认不排序。
- `COUNT`：限制返回数量。

查询指定坐标 10km 内的位置：

```shell
127.0.0.1:6379> GEOSEARCH subways FROMLONLAT 116.403878 39.914942 BYRADIUS 10 km
1) "qianmen"
2) "nanluoguxiang"
3) "shichahai"
```

同时返回距离：

```shell
127.0.0.1:6379> GEOSEARCH subways FROMLONLAT 116.403878 39.914942 BYRADIUS 10 km WITHDIST
1) 1) "qianmen"
   2) "0.9349"
2) 1) "nanluoguxiang"
   2) "2.7812"
3) 1) "shichahai"
   2) "3.2521"
```

按距离由远到近排序，只取前 2 个：

```shell
127.0.0.1:6379> GEOSEARCH subways FROMLONLAT 116.403878 39.914942 BYRADIUS 10 km WITHDIST DESC COUNT 2
1) 1) "shichahai"
   2) "3.2521"
2) 1) "nanluoguxiang"
   2) "2.7812"
```

以集合成员前门为中心查询 10km 内的位置：

```shell
127.0.0.1:6379> GEOSEARCH subways FROMMEMBER qianmen BYRADIUS 10 km
1) "qianmen"
2) "nanluoguxiang"
3) "shichahai"
```

`GEOSEARCH` 的执行代价不低，建议根据业务场景为查询结果增加缓存。

## GEOHASH

`GEOHASH` 返回 11 个字符的 geohash 字符串，内部使用 52 位表示：

```shell
GEOHASH key member [member ...]
```

查询前门的 geohash：

```shell
127.0.0.1:6379> GEOHASH subways qianmen
1) "wx4g0bg02n0"
```

geohash 有以下特点：

- 可以从右侧截断缩短，精度会降低，但仍指向同一区域。
- 可以在 [geohash.org](http://geohash.org/) 上查询，例如 `http://geohash.org/wx4g0bg02n0`。
- 前缀相同的 geohash 通常距离较近，但前缀不同并不能说明距离远。
