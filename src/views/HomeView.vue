<<template>
  <v-container>
    <h1 class="text-h3 mb-6">Моя библиотека</h1>
    
    <v-row class="mb-4" align="center">
      <v-col cols="12" sm="8" md="9">
        <v-text-field
          v-model="searchQuery"
          @input="updateSearch"
          label="Поиск книг"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          density="compact"
          hide-details
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="4" md="3">
        <v-select
          v-model="sortBy"
          @update:model-value="updateSort"
          :items="sortOptions"
          label="Сортировка"
          variant="outlined"
          density="compact"
          hide-details
        ></v-select>
      </v-col>
    </v-row>

    <v-row>
      <v-col v-for="book in filteredBooks" :key="book.id" cols="12" sm="6" md="4">
        <v-card>
          <v-img :src="book.cover" height="200" contain></v-img>
          <v-card-title>{{ book.title }}</v-card-title>
          <v-card-subtitle>{{ book.author }}</v-card-subtitle>
          <v-card-actions>
            <router-link :to="'/book/' + book.id" class="text-primary text-decoration-none">Подробнее →</router-link>
            <v-btn icon variant="plain" @click="toggleFavorite(book.id)">
              <v-icon color="pink">
                {{ book.favorite ? 'mdi-heart' : 'mdi-heart-outline' }}
              </v-icon>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      searchQuery: '',
      sortBy: 'title',
      sortOptions: [
        { title: 'По названию', value: 'title' },
        { title: 'По году', value: 'year' },
        { title: 'По автору', value: 'author' }
      ]
    }
  },
  computed: {
    filteredBooks() {
      return this.$store.getters.filteredBooks
    }
  },
  methods: {
    toggleFavorite(bookId) {
      this.$store.commit('TOGGLE_FAVORITE', bookId)
    },
    updateSearch() {
      this.$store.commit('SET_SEARCH_QUERY', this.searchQuery)
    },
    updateSort() {
      this.$store.commit('SET_SORT_BY', this.sortBy)
    }
  }
}
</script>