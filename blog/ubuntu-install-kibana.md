---
date: 2021-09-17
---
# Ubuntu 安装 Kibana

Kibana 是 Elastic Stack 的可视化界面，需要先安装 Elasticsearch，参考 [Elasticsearch 安装](/blog/elasticsearch-install)。

## 添加 PGP 公钥和软件源

安装 Elasticsearch 时已经导入过公钥，可以跳过这一步：

```bash
wget -qO - https://artifacts.elastic.co/GPG-KEY-elasticsearch | sudo gpg --dearmor -o /usr/share/keyrings/elasticsearch-keyring.gpg
```

添加 8.x 软件源（如果已添加过可跳过）：

```bash
sudo apt install apt-transport-https
echo "deb [signed-by=/usr/share/keyrings/elasticsearch-keyring.gpg] https://artifacts.elastic.co/packages/8.x/apt stable main" | sudo tee /etc/apt/sources.list.d/elastic-8.x.list
```

## 安装 Kibana

```bash
sudo apt update && sudo apt install kibana
```

## 管理命令

```bash
sudo systemctl daemon-reload
sudo systemctl enable kibana   # 开机启动
sudo systemctl start kibana    # 启动
sudo systemctl stop kibana     # 停止
sudo systemctl status kibana   # 状态
```

启动后在浏览器访问 `http://localhost:5601`。

## 首次访问配置

打开页面后会提示输入 `Enrollment token`，在 Elasticsearch 所在机器执行：

```bash
sudo /usr/share/elasticsearch/bin/elasticsearch-create-enrollment-token -s kibana
```

将生成的 token 粘贴到页面中，点击 `Configure Elastic`。随后页面会要求输入验证码，在 Kibana 所在机器执行：

```bash
sudo /usr/share/kibana/bin/kibana-verification-code
```

输入输出的六位验证码，最后使用安装 Elasticsearch 时生成的 `elastic` 用户名和密码登录。

## 中文界面

Kibana 的配置文件为 `/etc/kibana/kibana.yml`，在末尾添加：

```yaml
i18n.locale: "zh-CN"
```

重启 Kibana 后界面即变为中文：

```bash
sudo systemctl restart kibana
```

## 目录布局

| 类型 | 说明 | 默认路径 |
| --- | --- | --- |
| home | Kibana 安装目录 | `/usr/share/kibana` |
| bin | 启动脚本和 `kibana-plugin` 等命令 | `/usr/share/kibana/bin` |
| config | 配置文件 `kibana.yml` | `/etc/kibana` |
| data | 数据文件 | `/var/lib/kibana` |
| logs | 日志文件 | `/var/log/kibana` |
| plugins | 插件目录 | `/usr/share/kibana/plugins` |
