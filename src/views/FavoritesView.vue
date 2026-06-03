<<template>
  <v-container>
    <h1 class="text-h3 mb-6">Избранное</h1>
    <v-row v-if="favoriteBooks.length > 0">
      <v-col v-for="book in favoriteBooks" :key="book.id" cols="12" sm="6" md="4">
        <v-card>
          <v-img :src="book.cover" height="200" contain></v-img>
          <v-card-title>{{ book.title }}</v-card-title>
          <v-card-subtitle>{{ book.author }}</v-card-subtitle>
          <v-card-actions>
            <router-link :to="'/book/' + book.id" class="text-primary text-decoration-none">Подробнее →</router-link>
            <v-btn icon variant="plain" @click="removeFavorite(book.id)">
              <v-icon color="pink">mdi-heart</v-icon>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
    <p v-else class="text-h6 text-grey">Нет избранных книг</p>
    <router-link to="/" class="text-primary text-decoration-none d-block mt-4">← На главную</router-link>
  </v-container>
</template>

<script>
export default {
  computed: {
    favoriteBooks() {
      return this.$store.getters.favoriteBooks
    }
  },
  methods: {
    removeFavorite(bookId) {
      this.$store.commit('TOGGLE_FAVORITE', bookId)
    }
  }
}
</script>