import './assets/main.css'
import Antd from 'ant-design-vue';
import { createApp } from 'vue'
// import { Antd } from 'ant-design-vue'
import App from './App.vue'
const app = createApp(App)
// app.use(Antd)
app.use(Antd).mount('#app')
