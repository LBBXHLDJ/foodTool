import Vue from 'vue'
import App from './App.vue'

Vue.config.productionTip = false

App.mpType = 'app'

// 云开发初始化已在App.vue的onLaunch生命周期中完成

const app = new Vue({
  ...App
})
app.$mount()