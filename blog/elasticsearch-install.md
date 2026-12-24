---
date: 2024-01-26
---
# Elasticsearch 安装

## 什么是 Elasticsearch？

Elasticsearch 是 Elastic Stack 的核心分布式搜索和分析引擎。

Elastic Stack 还有 Kibana、Beats 和 Logstash 等。

Elasticsearch 为所有类型的数据提供近乎实时的搜索和分析。无论是结构化或者非结构化的文本、数字数据或者地理信息数据等，Elasticsearch 都可以对其进行有效存储和索引以便支持快速搜索。不仅可以进行简单的数据索引、聚合信息，还可以发现数据中的趋势和模式。随着数据和查询量的增长，Elasticsearch 的分布式特性也可以使部署无缝扩展。

还支持以下场景：

- 将搜索框添加到应用程序或者网站
- 存储和分析日志，指标和安全事件数据
- 使用机器学习对数据实时自动建模行为
- 作为向量数据库创建、存储和搜索向量嵌入
- 作为存储引擎实现业务工作流程自动化
- 作为地理信息系统（GIS）实现管理、集成和分析空间信息
- 作为生物信息学研究工具实现存储和处理遗传数据

## 安装步骤

- 安装公共签名密钥：

```bash
wget -qO - https://artifacts.elastic.co/GPG-KEY-elasticsearch | sudo gpg --dearmor -o /usr/share/keyrings/elasticsearch-keyring.gpg
```

- 保存定义的源到 `/etc/apt/sources.list.d/elastic-8.x.list`：

```bash
echo "deb [signed-by=/usr/share/keyrings/elasticsearch-keyring.gpg] https://artifacts.elastic.co/packages/8.x/apt stable main" | sudo tee /etc/apt/sources.list.d/elastic-8.x.list
```

- 安装 Elasticsearch 包：

```bash
sudo apt update && sudo apt install elasticsearch
```

- 注意安全配置

在执行如上命令时，会看到终端出现的文字提示：

```bash
--------------------------- Security autoconfiguration information ------------------------------

Authentication and authorization are enabled.
TLS for the transport and HTTP layers is enabled and configured.

The generated password for the elastic built-in superuser is : <终端生成的密码>

If this node should join an existing cluster, you can reconfigure this with
'/usr/share/elasticsearch/bin/elasticsearch-reconfigure-node --enrollment-token <token-here>'
after creating an enrollment token on your existing cluster.

You can complete the following actions at any time:

Reset the password of the elastic built-in superuser with 
'/usr/share/elasticsearch/bin/elasticsearch-reset-password -u elastic'.

Generate an enrollment token for Kibana instances with 
 '/usr/share/elasticsearch/bin/elasticsearch-create-enrollment-token -s kibana'.

Generate an enrollment token for Elasticsearch nodes with 
'/usr/share/elasticsearch/bin/elasticsearch-create-enrollment-token -s node'.
```

以上提示已经默认启用身份认证功能，并为超级用户生成了密码（终端会显示该密码，请及时保存）。

其它的提示以及命令不在这里讲解，因为这是一个入门的教程，并不是一个集群配置教程。

## 管理命令

- 设置开机启动

```bash
sudo systemctl enable elasticsearch
```

- 启动

```bash
sudo systemctl start elasticsearch
```

- 停止

```bash
sudo systemctl stop elasticsearch
```

- 测试 Elasticsearch 是否运行

```bash
sudo curl -u elastic:<生成的密码> --cacert /etc/elasticsearch/certs/http_ca.crt https://localhost:9200
```

```json
{
  "name" : "ubuntu",
  "cluster_name" : "elasticsearch",
  "cluster_uuid" : "b1FDd_OlSBCQWWiZlara1w",
  "version" : {
    "number" : "8.12.0",
    "build_flavor" : "default",
    "build_type" : "deb",
    "build_hash" : "1665f706fd9354802c02146c1e6b5c0fbcddfbc9",
    "build_date" : "2024-01-11T10:05:27.953830042Z",
    "build_snapshot" : false,
    "lucene_version" : "9.9.1",
    "minimum_wire_compatibility_version" : "7.17.0",
    "minimum_index_compatibility_version" : "7.0.0"
  },
  "tagline" : "You Know, for Search"
}
```

## 相关文件目录

| 类型 | 说明 | 默认位置 |
|:---:|:---:|:---:|
| home | Elasticsearch home 目录或者说 `$ES_HOME` | `/usr/share/elasticsearch` |
| bin | 可执行脚本，包含 `elasticsearch` 启动节点、`elasticsearch-plugin` 安装插件 | /usr/share/elasticsearch/bin |
| conf | 配置文件，包含 `elasticsearch.yml` | `/etc/elasticsearch` |
| conf | 环境变量，包含堆大小，文件描述符等 | `/etc/default/elasticsearch` |
| conf | 生成的用于 transport 和 HTTP 层的 TLS key 和证书 | `/etc/elasticsearch/certs` |
| data | 节点上每个索引/分片的数据文件的位置 | `/var/lib/elasticsearch` |
| jdk | 用于运行 Elasticsearch 的捆绑 JAVA 开发套件。可以在 `/etc/default/elasticsearch` 中设置 `ES_JAVA_HOME` 环境变量重写 | `/usr/share/elasticsearch/jdk` |
| logs | 日志文件位置 | `/var/log/elasticsearch` |
| plugins | 插件文件位置。每个插件都有一个子目录 | `/usr/share/elasticsearch/plugins` |
| repo | 快照仓库位置 | 未配置 |

## 参考文档

- [Install Elasticsearch with Debian Package](https://www.elastic.co/guide/en/elasticsearch/reference/8.12/deb.html)