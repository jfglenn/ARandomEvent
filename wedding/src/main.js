import Vue from 'vue'
import App from './App.vue'
import router from './router/router'
import store from './store'
import './assets/global.css'; // or .scss, .less

// Import firebase to initialize it
import './firebase.js'

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
