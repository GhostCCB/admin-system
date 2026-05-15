import './assets/main.css'// 引入全局样式

import { createApp } from 'vue'// 引入 Vue 应用创建函数
import App from './App.vue'// 引入根组件
import router from './router'// 引入路由模块
import './assets/css/global.css'// 引入全局样式
import ElementPlus from 'element-plus'// 引入 Element Plus 框架
//import 'element-plus/dist/index.css'// 引入 Element Plus 样式
import './assets/css/index.scss'// 引入 Element Plus 自定义样式
import zhCn from 'element-plus/es/locale/lang/zh-cn'// 引入 Element Plus 中文语言包
import * as ElementPlusIconsVue from '@element-plus/icons-vue'// 引入 Element Plus 图标组件

const app = createApp(App)// 创建 Vue 应用实例
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)// 注册 Element Plus 图标组件
}

app.use(router)
app.use(ElementPlus, {
    locale: zhCn,
})
app.mount('#app')
