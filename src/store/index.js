import { createStore } from 'vuex'

export default createStore({
  state: {
    books: [
      {id: 1, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', year: 1966, pages: 480, cover: 'https://imo10.labirint.ru/books/668307/cover.jpg/242-0', shortDesc: 'Философский роман о вечной борьбе добра и зла.', fullDesc: '«Мастер и Маргарита» — роман Михаила Булгакова, работа над которым велась с 1928 года до смерти писателя.', link: 'https://www.litres.ru/audiobook/mihail-bulgakov/master-i-margarita-173434/', favorite: false},
      {id: 2, title: 'Преступление и наказание', author: 'Фёдор Достоевский', year: 1866, pages: 672, cover: 'https://www.moscowbooks.ru/image/book/683/orig/i683721.jpg?cu=20191211160523', shortDesc: 'Психологический роман о моральных терзаниях.', fullDesc: '«Преступление и наказание» — социально-психологический роман Фёдора Достоевского.', link: 'https://www.litres.ru/audiobook/fedor-dostoevskiy/prestuplenie-i-nakazanie-173687/', favorite: false},
      {id: 3, title: 'Гроза', author: 'Александр Островский', year: 1859, pages: 128, cover: 'https://cdn.eksmo.ru/v2/ITD000000001140843/COVER/cover1__w820.jpg', shortDesc: 'Драма о столкновении старого и нового.', fullDesc: '«Гроза» — драма в пяти действиях Александра Островского.', link: 'https://www.litres.ru/audiobook/aleksandr-ostrovskiy/groza-69977566/', favorite: false},
    ],
    searchQuery: '',
    sortBy: 'title'
  },
  mutations: {
    TOGGLE_FAVORITE(state, bookId) {
      const book = state.books.find(b => b.id === bookId)
      if (book) {
        book.favorite = !book.favorite
      }
    },
    SET_SEARCH_QUERY(state, query) {
      state.searchQuery = query
    },
    SET_SORT_BY(state, sortType) {
      state.sortBy = sortType
    }
  },
  getters: {
    favoriteBooks: state => state.books.filter(b => b.favorite),
    filteredBooks: state => {
      let result = state.books
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase()
        result = result.filter(b => 
          b.title.toLowerCase().includes(query) || 
          b.author.toLowerCase().includes(query)
        )
      }
      return result.sort((a, b) => {
        if (state.sortBy === 'title') return a.title.localeCompare(b.title)
        if (state.sortBy === 'year') return a.year - b.year
        if (state.sortBy === 'author') return a.author.localeCompare(b.author)
        return 0
      })
    }
  }
})