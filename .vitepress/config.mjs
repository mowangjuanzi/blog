import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "魔王卷子",
  description: "魔王卷子，包含技术博客和相关笔记等",
  srcExclude: ['README.md'],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "PHP 基金会", link: "/php-foundation/" },
      { text: "PHP Annotated", link: "/php-annotated/" },
      { text: "博客", link: "/blog/" },
    ],

    sidebar: {
      "/php-foundation": {
        text: "PHP 基金会",
        link: "/php-foundation/",
        items: [
          {text: "PHP 基金会祝您节日快乐！", link: "/php-foundation/2024-12-23-happy-holidays-from-the-php-foundation.md"},
          {text: "PHP 基金会支持开源承诺", link: "/php-foundation/open-source-pledge.md"},
          {text: "PHP 核心综述 #19", link: "/php-foundation/php-core-roundup-19.md"},
          {text: "加入开源网络安全标准", link: "/php-foundation/open-source-community-cra-compliance-initiative.md"},
          {text: "2023 年影响力和透明度报告", link: "/php-foundation/transparency-and-impact-report-2023.md"},
          {text: "PHP 基金会团队更新 2024", link: "/php-foundation/team-update-2024.md"}
        ]
      },
      "/php-annotated": {
        text: "PHP Annotated",
        link: "/php-annotated/",
        items: [
          { text: "2024 年 2 月至 3 月", link: "/php-annotated/2024.02-03.md" },
          { text: "2024 年 1 月", link: "/php-annotated/2024.01.md" },
          { text: "2023 年 12 月", link: "/php-annotated/2023.12.md" },
          { text: "2023 年 11 月", link: "/php-annotated/2023.11.md" },
          { text: "2022 年 1 月", link: "/php-annotated/2022.01.md" }
        ]
      },
      "/blog": {
        text: "博客",
        link: "/blog/",
        items: [
          {
            text: "2025",
            items: [
              { text: "Laravel 广播，使用 Reverb", link: "/blog/laravel-broadcasting-reverb.md" },
              { text: "DOMPDF 输出 PDF & 中文乱码", link: "/blog/dompdf-chinese.md" },
              { text: "Ubuntu 安装 PHP", link: "/blog/ubuntu-apt-php.md" },
            ]
          },
          {
            text: "2024",
            items: [
              { text: "Elasticsearch 安装", link: "/blog/elasticsearch-install.md" },
            ]
          },
          {
            text: "2023",
            items: [
              { text: "PHP 之 Xdebug", link: "/blog/php-xdebug-tutorial.md" },
            ]
          },
          {
            text: "2022",
            items: [
              { text: "PHP 密码函数", link: "/blog/php-password.md" },
              { text: "Linux 下安装 MySQL", link: "/blog/linux-install-mysql.md" },
              { text: "Linux 下安装 Node.js", link: "/blog/linux-install-nodejs.md" },
              { text: "Ubuntu 运行 AppImage 提示缺少 libfuse2", link: "/blog/ubuntu-appimage-fuse.md" },
              { text: "APP webview 加载优化", link: "/blog/app-webview-optimization.md" },
              { text: "Ubuntu 常用软件推荐", link: "/blog/software-using.md" },
              { text: "Redis 安装及其基础操作", link: "/blog/redis-start.md" },
              { text: "网络基础", link: "/blog/network-basis.md" },
              { text: "二进制", link: "/blog/cs-binary.md" },
              { text: "Ubuntu 安装后常用配置", link: "/blog/ubuntu-post-installation.md" },
              { text: "MySQL 重置密码", link: "/blog/mysql-reset-password.md" },
              { text: "Sentry 磁盘占用清理", link: "/blog/sentry-cleanup-data.md" },
            ]
          },
          {
            text: "2021",
            items: [
              { text: "Git 基础用法", link: "/blog/git-basic-usage.md" },
              { text: "Ubuntu 安装 Nginx", link: "/blog/ubuntu-install-nginx.md" },
              { text: "Ubuntu 安装 Docker", link: "/blog/ubuntu-install-docker.md" },
              { text: "Ubuntu 支持 OneDrive", link: "/blog/linux-install-onedrive.md" },
              { text: "Ubuntu 安装 Kibana", link: "/blog/ubuntu-install-kibana.md" },
            ]
          },
          {
            text: "2020",
            items: [
              { text: "CORS 的一点事", link: "/blog/one-thing-of-cors.md" },
            ]
          },
          {
            text: "2019",
            items: [
              { text: "依托 Illuminate 组件实现数据库迁移（后续）", link: "/blog/migrate-packagist.md" },
              { text: "依托 Illuminate 组件实现数据库迁移", link: "/blog/use-migration-with-illuminate.md" },
              { text: "并行请求测试", link: "/blog/parallel-request-testing.md" },
              { text: "Lumen 实现 SQL 监听", link: "/blog/lumen-listen-sql-logger.md" },
              { text: "PHP 之内置 Web 服务器", link: "/blog/php-built-in-web-server.md" },
              { text: "Nginx 自定义日志记录请求时间", link: "/blog/nginx-statistics-request-time.md" },
            ]
          },
          {
            text: "2018",
            items: [
              { text: "在终端中使用 VS Code 打开文件或者文件夹", link: "/blog/open-file-or-folder-in-terminal-vscode.md" },
              { text: "程序员必读书籍", link: "/blog/programmer-must-read-books.md" },
              { text: "PHP 汉字转拼音", link: "/blog/php-chinese-characters-to-pinyin.md" },
              { text: "Laravel 中 DB_TIMEZONE 的坑", link: "/blog/laravel-db-timezone.md" },
              { text: "Laravel 中表单空值被转换为 null 的解决方案", link: "/blog/laravel-input-empty-value-to-null.md" },
              { text: "sudo 免密码", link: "/blog/sudo-password-free.md" },
              { text: "HTTP 协议之 URL 语法", link: "/blog/http-protocol-url-syntax.md" },
              { text: "Git 为不同的项目设置不同的邮箱", link: "/blog/git-set-different-email-for-different-projects.md" },
              { text: "Ubuntu 修改时区", link: "/blog/ubuntu-set-timezone.md" },
              { text: "PHP 版链表的实现", link: "/blog/php-linked-list.md" },
              { text: "使用 awk 批量重命名文件", link: "/blog/awk-run-mv-command.md" },
              { text: "Vim 设置 Tab 为四个空格", link: "/blog/vim-set-tab-four-space.md" },
              { text: "Ubuntu 设置静态 IP", link: "/blog/linux-static-ip.md" },
            ]
          },
          {
            text: "2017",
            items: [
              { text: "《程序员的呐喊》总结", link: "/blog/programmer-cry.md" },
              { text: "软技能——代码之外的生存指南", link: "/blog/soft-skills.md" },
              { text: "Linux 下安装 Composer", link: "/blog/linux-install-composer.md" },
              { text: "Redis 的 GEO 特性", link: "/blog/redis-geo.md" },
              { text: "Laravel Validator 更新时验证记录唯一的小技巧", link: "/blog/laravel-validator-update-only-row.md" },
            ]
          }
        ]
      }
    },

    footer: {
      message: '<a href="https://beian.miit.gov.cn/">鲁ICP备13027795号-1</a>',
      copyright: 'Copyright © 2015-2025 魔王卷子'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/mowangjuanzi/blog' }
    ],

    editLink: {
      pattern: "https://github.com/mowangjuanzi/blog/edit/main/:path"
    },

    lastUpdated: {
      text: "最后更新于",
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    }
  }
})
