<<template>
  <v-container v-if="book">
    <router-link to="/" class="text-primary text-decoration-none mb-4 d-block">← Назад</router-link>
    <v-card>
      <v-img :src="book.cover" height="300" contain></v-img>
      <v-card-title class="text-h4">{{ book.title }}</v-card-title>
      <v-card-subtitle class="text-h6">{{ book.author }}</v-card-subtitle>
      <v-card-text>
        <p>Год издания: {{ book.year }}</p>
        <p>Страниц: {{ book.pages }}</p>
        <p class="mt-4">{{ book.fullDesc }}</p>
      </v-card-text>
      <v-card-actions>
        <a :href="book.link" target="_blank" class="text-primary text-decoration-none">Читать на ЛитРес →</a>
        <v-btn icon variant="plain" @click="toggleFavorite">
          <v-icon color="pink">
            {{ book.favorite ? 'mdi-heart' : 'mdi-heart-outline' }}
          </v-icon>
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script>
export default {
  computed: {
    books() {
      return this.$store.state.books
    },
    book() {
      return this.books.find(b => b.id === parseInt(this.$route.params.id))
    }
  },
  methods: {
    toggleFavorite() {
      if (this.book) {
        this.$store.commit('TOGGLE_FAVORITE', this.book.id)
      }
    }
  }
}
</script>