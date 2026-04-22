<template>
  <div class="container mt-4">
    <h2>Фотографы</h2>

    <button class="btn btn-success mb-3"
            @click="$router.push('/photographers/add')">
      Добавить
    </button>

    <thead class="table-dark">
    <tr>
      <th>ID</th>
      <th>Имя</th>
      <th>Стаж</th>
      <th>Тип съемки</th>
      <th>Действия</th>
    </tr>
    </thead>

    <tbody>
    <tr v-for="p in photographers" :key="p.id">
      <td>{{ p.id }}</td>
      <td>{{ p.name }}</td>
      <td>{{ p.experience }}</td>
      <td>{{ getTypeName(p.typeId) }}</td>
      <td>
        <button class="btn btn-primary btn-sm me-2"
                @click="$router.push('/photographers/edit/' + p.id)">
          Редактировать
        </button>

        <button class="btn btn-danger btn-sm"
                @click="remove(p.id)">
          Удалить
        </button>
      </td>
    </tr>
    </tbody>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  computed: mapState(['photographers']),

  methods: {
    remove(id) {
      fetch('/delete-item')
          .then(() => {
            this.$store.state.photographers =
                this.photographers.filter(p => p.id !== id)
          })
    },

    getTypeName(typeId) {
      const t = this.$store.state.types.find(t => t.id == typeId)
      return t ? t.name : '—'
    }
  }
}
</script>