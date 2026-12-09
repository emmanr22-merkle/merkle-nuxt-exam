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
      lazy: true
    }
  )

  const sortedGames = computed(() => {
    if (!games.value) return [];

    return [...games.value].sort((a, b) => {
      return a.average_rating - b.average_rating
    })
  })
</script>

<template>
  <h1>Top 15 Games</h1>

  <div v-if="status === 'idle' || status === 'pending'" class="grid-lists"> 
    <div v-for="n in 15" :key="n" class="skeleton">skeleton</div>
  </div>

  <div v-else-if="error">
    <p>Something went wrong</p>
  </div>

  <ul else class="grid-lists">
    <li v-for="game in sortedGames">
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
</style>