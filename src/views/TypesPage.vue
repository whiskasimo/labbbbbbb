<template>
  <div class="container mt-4">
    <h2>Типы съемки</h2>

    <button class="btn btn-success mb-3"
            @click="$router.push('/types/add')">
      Добавить
    </button>

    <table class="table table-striped table-bordered">
      <thead class="table-dark">
      <tr>
        <th>ID</th>
        <th>Название</th>
        <th>Действия</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="t in types" :key="t.id">
        <td>{{ t.id }}</td>
        <td>{{ t.name }}</td>
        <td>
          <button class="btn btn-primary btn-sm me-2"
                  @click="$router.push('/types/edit/' + t.id)">
            Редактировать
          </button>

          <button class="btn btn-danger btn-sm"
                  @click="remove(t.id)">
            Удалить
          </button>
        </td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  computed: mapState(['types']),
  mounted() {
    this.$store.dispatch('loadTypes')
  },
  methods: {
    remove(id) {
      fetch('/delete-item')
          .then(() => {
            alert('Удаление не работает')
            this.$store.state.types =
                this.types.filter(t => t.id !== id)
          })
    }
  }
}
</script>