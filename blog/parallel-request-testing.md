---
date: 2019-10-29
---
# 并行请求测试

如果对外接口内部需要调用多个底层接口，串行请求的耗时就会累加。这里用多种方式连续请求同一个地址 10 次，对比总耗时，来选择更合适的方案。

> 以下数据是 2019 年在旧版本环境下的测试结果，仅作方案对比参考，实际耗时以当前环境为准。测试版本：PHP 7.3.8、Swoole 4.4.8、cURL 7.65.3。

## 串行请求

PHP 默认的串行请求：

```php
$urls = array_fill(0, 10, "cn.bing.com");

foreach ($urls as $item) {
    geturl($item);
}

function geturl($url)
{
    $ch = curl_init();
    curl_setopt_array($ch, [
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS      => 5,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_URL => "http://" . $url,
    ]);

    $output = curl_exec($ch);
    curl_close($ch);

    var_dump(strlen($output));
}
```

执行时间：

```bash
real    0m1.150s
user    0m0.045s
sys     0m0.040s
```

## cURL 并发请求

使用 `curl_multi_*` 并发发起请求：

```php
$urls = array_fill(0, 10, "cn.bing.com");

$master   = curl_multi_init();
$handles  = [];
$std_options = [
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_MAXREDIRS      => 5,
    CURLOPT_RETURNTRANSFER => true,
];

foreach ($urls as $url) {
    $ch = curl_init();
    $options = $std_options;
    $options[CURLOPT_URL] = "http://" . $url;
    curl_setopt_array($ch, $options);
    curl_multi_add_handle($master, $ch);
    $handles[] = $ch;
}

do {
    $status = curl_multi_exec($master, $running);

    if ($status !== CURLM_OK) {
        break;
    }

    while ($done = curl_multi_info_read($master)) {
        $output = curl_multi_getcontent($done['handle']);
        var_dump(strlen($output));
        curl_multi_remove_handle($master, $done['handle']);
        curl_close($done['handle']);
    }

    if ($running) {
        curl_multi_select($master);
    }
} while ($running && $status === CURLM_OK);

curl_multi_close($master);
```

执行时间：

```bash
real    0m0.246s
user    0m0.081s
sys     0m0.173s
```

## Swoole 协程请求

```php
use Swoole\Coroutine\Channel;
use Swoole\Runtime;

Runtime::enableCoroutine();

$urls = array_fill(0, 10, "cn.bing.com");
$chan = new Channel(count($urls));

go(function () use ($chan, $urls) {
    foreach ($urls as $item) {
        var_dump($chan->pop());
    }
});

foreach ($urls as $url) {
    go(function () use ($chan, $url) {
        $cli = new Swoole\Coroutine\Http\Client($url, 80);
        $cli->get('/');

        $chan->push([$url => strlen($cli->getBody())]);
    });
}
```

执行时间：

```bash
real    0m0.140s
user    0m0.019s
sys     0m0.031s
```

## Golang 协程

```go
package main

import (
	"fmt"
	"io"
	"net/http"
)

func main() {
	ch := make(chan string)

	urls := make([]string, 10)
	for i := range urls {
		urls[i] = "https://www.baidu.com"
	}

	for _, url := range urls {
		go fetch(url, ch)
	}
	for range urls {
		<-ch
	}
}

func fetch(url string, ch chan<- string) {
	resp, err := http.Get(url)
	if err != nil {
		ch <- fmt.Sprint(err)
		return
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		ch <- fmt.Sprint(err)
		return
	}
	ch <- fmt.Sprint(len(body))
}
```

执行时间：0.185s

## Node.js

```js
const axios = require('axios');
const urls = Array(10).fill("https://www.baidu.com");

async function fetchAll() {
  const promiseAll = urls.map(url => axios.get(url));
  const res = await Promise.all(promiseAll);
  // res.forEach(val => console.log(val.data.length));
}

fetchAll();
```

执行时间：0.344s

## 结论

并发请求明显快于串行请求，其中 Swoole 协程和 Golang 协程的效果最好，cURL 并发也能满足大部分场景。
