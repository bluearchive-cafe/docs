import { defineConfig } from 'vitepress'
import { zhTheme } from './locales/zh.ts'
import { enTheme } from './locales/en.ts'

export default defineConfig({
  srcDir: 'docs',
  base: process.env.BASE_PATH ?? '/',

  lastUpdated: true,

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: '蔚蓝咖啡厅文档',
      description: '蔚蓝咖啡厅汉化客户端与 Cafe Launcher 的安装、使用和故障排查文档。',
      markdown: {
        container: {
          infoLabel: '信息',
          noteLabel: '注意',
          tipLabel: '提示',
          warningLabel: '警告',
          dangerLabel: '危险',
          importantLabel: '重要',
          cautionLabel: '小心',
          detailsLabel: '详情'
        },
        codeCopyButton: {
          tooltipText: '复制代码',
          copiedText: '已复制'
        }
      },
      themeConfig: zhTheme
    },
    en: {
      label: 'English',
      lang: 'en',
      title: 'BlueArchive.Cafe Docs',
      description: 'Installation, configuration, and troubleshooting for the Chinese localization client and Cafe Launcher.',
      themeConfig: enTheme
    }
  },

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                displayDetails: '显示详情',
                resetButtonTitle: '清除搜索',
                backButtonTitle: '返回',
                noResultsText: '没有找到相关结果',
                footer: {
                  selectText: '选择',
                  selectKeyAriaLabel: '回车键',
                  navigateText: '切换',
                  navigateUpKeyAriaLabel: '上方向键',
                  navigateDownKeyAriaLabel: '下方向键',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'Esc 键'
                }
              }
            }
          }
        }
      }
    }
  }
})
