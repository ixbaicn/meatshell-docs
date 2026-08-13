import DefaultTheme from 'vitepress/theme'
import DownloadCard from './components/DownloadCard.vue'
import GroupCard from './components/GroupCard.vue'
import './custom.css'

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    app.component('DownloadCard', DownloadCard)
    app.component('GroupCard', GroupCard)
  },
}