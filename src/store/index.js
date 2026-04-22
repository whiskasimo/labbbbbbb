import { createStore } from 'vuex'

export default createStore({
    state: {
        state: {
            photographers: [
                { id: 1, name: 'Иван', typeId: 1 },
                { id: 2, name: 'Анна', typeId: 2 }
            ],
            types: [
                { id: 1, name: 'Портрет' },
                { id: 2, name: 'Свадебная' }
            ]
        }
    },
  mutations: {
    setPhotographers(state, data) { state.photographers = data },
    setTypes(state, data) { state.types = data }
  },
  actions: {
    loadPhotographers({ commit }) {
      fetch('/data/photographers.json')
        .then(r => r.json())
        .then(data => commit('setPhotographers', data))
    },
    loadTypes({ commit }) {
      fetch('/data/types.json')
        .then(r => r.json())
        .then(data => commit('setTypes', data))
    }
  }
})