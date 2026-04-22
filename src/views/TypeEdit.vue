<template>
  <div class="container mt-4">
    <h2>{{ isEdit ? 'Редактирование' : 'Добавление' }}</h2>

    <form @submit.prevent="save">
      <div class="mb-3">
        <label class="form-label">Название</label>
        <input v-model="form.name"
               class="form-control"
               required />
      </div>

      <button class="btn btn-success">
        Сохранить
      </button>

      <button type="button"
              class="btn btn-secondary ms-2"
              @click="$router.push('/types')">
        Назад
      </button>
    </form>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  data() {
    return { form: { name: '' } }
  },
  computed: {
    ...mapState(['types']),
    isEdit() {
      return !!this.$route.params.id
    }
  },
  mounted() {
    if (this.isEdit) {
      const t = this.types.find(t => t.id == this.$route.params.id)
      if (t) this.form = { ...t }
    }
  },
  methods: {
    save() {
      const url = this.isEdit ? '/update-item' : '/add-item'

      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.form)
      })
          .then(() => {
            alert('Запрос отправлен')
            this.$router.push('/types')
          })
    },

    remove(id) {
      fetch('/delete-item')
          .then(() => {
            this.$store.state.types =
                this.types.filter(t => t.id !== id)
          })
    }
  }
}
</script>