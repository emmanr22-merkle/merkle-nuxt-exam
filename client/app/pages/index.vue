<script setup lang="ts">
  const GAMES_TO_SHOW = 15;

  const { data: games, error, status } = useAsyncData(
    'randomGames',
    async () => {
      const { ids: gameIds } = await $fetch<{ ids: number[] }>('http://localhost:8000/api/v1/games/by-date-range?from=2015-01-01&to=2017-12-31');
      
      const randomGameIds = gameIds
        .map(id => ({ id, key: Math.random() }))
        .sort((a, b) => a.key - b.key)
        .slice(0, GAMES_TO_SHOW)
        .map(({ id }) => id)
      
      return randomGameIds;
    }
  )

  console.log(games.value);

  
</script>

<template>
  <h1>Top 15 Games</h1>
</template>