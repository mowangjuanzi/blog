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
          { text: "2023 年 11 月", link: "/php-annotated/2023.11.md" }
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
              { text: "Linux 下安装 Node.js", link: "/blog/linux-install-nodejs.md" },
              { text: "APP webview 加载优化", link: "/blog/app-webview-optimization.md" },
            ]
          },
          {
            text: "2019",
            items: [
              { text: "PHP 之内置 Web 服务器", link: "/blog/php-built-in-web-server.md" },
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
