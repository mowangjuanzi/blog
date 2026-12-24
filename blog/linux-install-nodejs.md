---
date: 2022-08-20
---
# Linux 下安装 Node.js

虽然名字里带 JavaScript，但这里所说的是 Node.js 运行时。

Node.js® 是一个基于 Chrome V8 引擎的 JavaScript 运行时环境。

## 安装 Node.js

因为 Ubuntu 自带的 Node.js 版本太低，至少要追上 LTS 版本，所以使用官方推荐的源进行安装。

首先添加源：

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
```

安装 NodeJS 和 Npm：

```bash
sudo apt install -y nodejs
```

查看版本（示例输出，实际版本号以安装的 LTS 为准）：

```bash
$ node -v
v24.22.0
$ npm -v
11.19.1
```

可能你安装的时候 npm 不是最新版本，可以使用如下命令更新到最新版本：

```bash
sudo npm install --location=global npm
```

## 安装 pnpm 及其其他的包管理

> corepack 是包管理器的管理器。具体看[废宅阿斗 NPM 即将被 Node.js 官方抛弃 → Corepack](https://zhuanlan.zhihu.com/p/408122100)

> 注意：Node.js 25 起不再随 Node.js 分发 corepack，Node.js 24 及更早版本仍保留实验性支持。

如果你的 Node.js 内置了 corepack，执行如下命令即可：

```bash
sudo corepack enable
```

查看版本（这里需要等一下，因为需要下载包，示例输出为 `11.24.0`）：

```bash
$ pnpm -v
11.24.0
```

如果使用的 Node.js 版本已经没有 corepack，可以直接使用 npm 安装 pnpm：

```bash
sudo npm install -g pnpm
```

## 设置镜像

这里需要注意的是，[淘宝镜像已停止解析](https://zhuanlan.zhihu.com/p/465424728) ，需要使用 [npmmirror](https://www.npmmirror.com/) 进行替换。

- npm

```bash
sudo npm config set registry https://registry.npmmirror.com
```

- pnpm

```bash
pnpm config set registry https://registry.npmmirror.com
```