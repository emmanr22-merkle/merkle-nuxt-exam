<script setup lang="ts">
  const GAMES_TO_SHOW = 15;

  const { data: games, error, status } = useAsyncData<GameWithStats[]>(
    'randomGames',
    async () => {
      const { ids: gameIds } = await $fetch<{ ids: number[] }>('/api/v1/games/by-date-range?from=2015-01-01&to=2017-12-31');
      
      const randomGameIds = gameIds
        .map(id => ({ id, key: Math.random() }))
        .sort((a, b) => a.key - b.key)
        .slice(0, GAMES_TO_SHOW)
        .map(({ id }) => id)
      
      return Promise.all(
        randomGameIds.map(async (id) => {
          const [game, stats] = await Promise.all([
            $fetch<{ data: Game }>(`/api/v1/games/${id}`),
            $fetch<{ data: GameStats }>(`/api/v1/games/${id}/stats`)
          ])
          return {
            ...game.data,
            average_rating: stats.data.average_rating,
            total_reviews: stats.data.total_reviews
          }
        })
      )
    },
    {
      lazy: true,
      // server: false
    }
  )

  const sortBy = ref<"rating" | "release">("rating");
  const sortedGames = computed(() => {
    if (!games.value) return [];

    return [...games.value].sort((a, b) => {
      if (sortBy.value === "release") {
        return b.release_date.localeCompare(a.release_date)
      }
      return a.average_rating - b.average_rating
    })
  })

  const selectedGenre = ref("")
  const genres = computed(() => {
    const names = (games.value ?? []).map(game => game.genre.name)
    return [...new Set(names)]
  })

  const gameLists = computed(() =>
    selectedGenre.value === ""
      ? sortedGames.value
      : sortedGames.value.filter(game => game.genre.name === selectedGenre.value)
  )
</script>

<template>
  <div class="header">
    <h1>Top 15 Games</h1>
    <div class="filter-section">
      <div class="filter-section__item">
        <label for="sort-by">Sort by</label>
        <select id="sory-by" v-model="sortBy">
          <option value="rating">Rating</option>
          <option value="release">Release</option>
        </select>
      </div>
      <div class="filter-section__item">
        <label for="sort-by">Genre</label>
        <select id="sory-by" v-model="selectedGenre">
          <option value="">All genres</option>
          <option v-for="genre in genres" :key="genre" :value="genre">
            {{ genre }}
          </option>
        </select>
      </div>
    </div>
  </div>

  <div v-if="status === 'idle' || status === 'pending'" class="grid-lists skeleton-lists"> 
    <div class="skeleton" v-for="n in 15">Loading</div>
  </div>

  <div v-else-if="error">
    <p>Something went wrong</p>
  </div>

  <ul else class="grid-lists">
    <li v-for="game in gameLists">
      <GameCard :game="game" />
    </li>
  </ul>
</template>

<style lang="scss" scoped>
@use "~/assets/variables" as *;

.grid-lists {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: $spacing-md;
  margin-top: $spacing-lg;
}

.header {
  display: flex;
  flex-direction: column;

  @media screen and (min-width: 981px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.filter-section {
  display: flex;
  gap: $spacing-sm;
}

.filter-section__item {
  display: flex;
  gap: 5px;
}

.skeleton {
  height: 480px;
  text-align: center;
  line-height: 480px;
  color: #999;
}
</style>