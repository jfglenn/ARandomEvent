import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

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
