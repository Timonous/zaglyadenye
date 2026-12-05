import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import './style.css'

const create = import.meta.env.DEV ? createApp : createSSRApp
create(App).mount('#app')
