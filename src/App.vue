<<template>
  <v-app>
    <v-app-bar color="primary">
      <v-app-bar-title>📚 Моя библиотека</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn variant="text" class="text-white" to="/">Главная</v-btn>
      <v-btn variant="text" class="text-white" to="/favorites">Избранное</v-btn>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <router-view></router-view>
    </v-main>
  </v-app>
</template>