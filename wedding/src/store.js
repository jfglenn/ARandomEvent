import Vue from 'vue'
import Vuex from 'vuex'
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";

Vue.use(Vuex)
const toastOptions = {
  position: "bottom-center",
  timeout: 15000,
  closeOnClick: false,
  pauseOnFocusLoss: true,
  draggable: false,
  maxToasts: 2,
  
  toastDefaults:{
    success:{
      toastClassName: "custom-success",  
    },
    error:{
      toastClassName: "custom-error",
    }
  }

};

const style = document.createElement('style')
style.textContent = `
  .custom-success {
  background-color: #748269;
    font-family: "JHandwriting";
  }
  .custom-error {
    background-color: #C6442A;
    font-family: "JHandwriting";
  }

}
  `
// style.textContent = `
//   .custom-success {
//     background-color: var(--clr-success-50) !important;
//     color: white !important;
//     z-index: 99999999;
//   }
//   .custom-error {
//     background-color: var(--clr-danger-50) !important;
//     color: white !important;
//     z-index: 99999999;
//   }
// `
document.head.appendChild(style)
Vue.use(Toast, toastOptions);

export default new Vuex.Store({
  state: {
    isWeddingParty: false,
    guestValid: false
  },
  getters: {
  },
  mutations: {
    updateUserContext(state, isWeddingParty){
      state.isWeddingParty = isWeddingParty;
    },
    setGuestValid(state, isGuestValid){
      state.guestValid = isGuestValid;
    }
  },
  actions: {
  },
  modules: {
  }
})
