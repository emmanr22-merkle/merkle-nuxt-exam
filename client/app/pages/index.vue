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

  console.log(games.value);

  
</script>

<template>
  <h1>Top 15 Games</h1>
</template>