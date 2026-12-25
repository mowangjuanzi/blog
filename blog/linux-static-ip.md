---
date: 2018-01-02
---
# Ubuntu 设置静态 IP

## 背景

虚拟机默认通过 DHCP 获取 IP，每次重启后地址可能变化，不方便通过终端连接。本文记录如何使用 `netplan` 设置静态 IP（以 Ubuntu 22.04/24.04 为例）。

## 配置

查看 `/etc/netplan` 下的配置文件：

```bash
$ ls /etc/netplan/
00-installer-config.yaml
```

编辑该文件，修改前内容通常为：

```yaml
# This is the network config written by 'subiquity'
network:
  ethernets:
    ens32:
      dhcp4: true
  version: 2
```

修改为静态 IP：

```yaml
# This is the network config written by 'subiquity'
network:
  ethernets:
    ens32:
      dhcp4: false
      dhcp6: false
      addresses:
        - 192.168.1.254/24
      routes:
        - to: default
          via: 192.168.1.1
      nameservers:
        addresses:
          - 114.114.114.114
  version: 2
```

配置项说明：

- `dhcp4`、`dhcp6`：是否自动获取 IPv4/IPv6 地址，设置为 `false` 表示不使用 DHCP。
- `addresses`：固定的 IP 地址，`/24` 是子网前缀长度。
- `routes`：指定默认网关。新版 netplan 使用默认路由，旧的 `gateway4` 已废弃。
- `nameservers`：DNS 服务器，可以配置多个地址。

### 子网掩码

`/24` 表示子网掩码，常见前缀对应关系：

| 前缀大小 | 子网掩码 |
|:---:|:---:|
| /24 | 255.255.255.0 |
| /25 | 255.255.255.128 |
| /26 | 255.255.255.192 |
| /27 | 255.255.255.224 |
| /28 | 255.255.255.240 |
| /29 | 255.255.255.248 |
| /30 | 255.255.255.252 |

## 应用配置

修改完成后先检查配置：

```bash
sudo netplan try
```

`netplan try` 会在超时后自动回滚，不要通过远程终端执行，以免失去连接。确认无误后应用：

```bash
sudo netplan apply
```
