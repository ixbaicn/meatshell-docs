import { defineConfig } from 'vitepress'

const base = '/meatshell-docs/'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "MeatShell",
  description: "MeatShell 是一个由 Rust + Slint 编写的轻量级、低内存占用的 SSH / 终端客户端",
  lang: 'zh-CN',
  lastUpdated: true,
  base,

  head: [
    ['link', { rel: 'icon', href: `${base}res/icon.png` }],
    ['meta', { name: 'theme-color', content: '#10b981' }],
  ],

  themeConfig: {
    logo: `${base}res/icon.png`,

    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      {
        text: '文档',
        items: [
          { text: '下载与安装', link: '/docs/Download' },
          { text: '快速上手', link: '/docs/quickstart' },
          { text: '功能特性', link: '/docs/features' },
          { text: '技术架构', link: '/docs/architecture' },
          { text: '常见问题', link: '/docs/faq' },
        ]
      },
      { text: '官方群组', link: '/community' },
      { text: '关于', link: '/about' },
      {
        text: '源码',
        link: 'https://github.com/yituorou/meatshell',
        target: '_blank',
        rel: 'noopener',
      },
    ],

    // 侧边栏
    sidebar: {
      '/docs/': [
        {
          text: '开始使用',
          items: [
            { text: '下载与安装', link: '/docs/Download' },
            { text: '快速上手', link: '/docs/quickstart' },
          ]
        },
        {
          text: '深入了解',
          items: [
            { text: '功能特性', link: '/docs/features' },
            { text: '技术架构', link: '/docs/architecture' },
          ]
        },
        {
          text: '帮助',
          items: [
            { text: '常见问题', link: '/docs/faq' },
          ]
        }
      ]
    },

    // 本地搜索
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
              }
            }
          }
        }
      }
    },

    // 社交媒体链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/yituorou/meatshell' }
    ],

    // 页脚
    footer: {
      copyright: 'Copyright © 2026 MeatShell · MIT OR Apache-2.0'
    },

    // 大纲配置
    outline: {
      label: '页面导航',
      level: [2, 3]
    },

    // 文档页脚（上一页/下一页）
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    // 最后更新时间
    lastUpdated: {
      text: '最后更新于'
    },

    // 其他中文标签
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  }
})
