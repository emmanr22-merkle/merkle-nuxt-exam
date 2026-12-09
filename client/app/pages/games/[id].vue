<script setup lang="ts">
const FALLBACK_IMG = "/placeholder-image.png"

const route = useRoute();
const id = route.params.id;

const { data: game, error, status } = useAsyncData<GameDetails>(
  `game${id}`,
  async () => {
    const [game, stats] = await Promise.all([
      $fetch<{ data: GameDetailsResponse }>(`/api/v1/games/${id}`),
      $fetch<{ data: GameStats }>(`/api/v1/games/${id}/stats`)
    ])
    return {
      ...game.data,
      average_rating: stats.data.average_rating,
      total_reviews: stats.data.total_reviews
    }
  },
  {
    lazy: true
  }
)

const featuredImg = computed(() => {
  return (
    game.value?.images.find(img => img.image_type === "Screenshot")?.image_url ||
    game.value?.images.find(img => img.image_type === "Cover")?.image_url ||
    FALLBACK_IMG
  )
})

const averageRating = computed(() => 
  game?.value?.average_rating === null 
    ? "No Rating"
    : `${game.value?.average_rating.toFixed(1)} / 10` 
)
</script>

<template>
  <div class="back-link">
    <NuxtLink to="/">Back To Home</NuxtLink>
  </div>
  <p v-if="status === 'pending' || status === 'idle'">
    Loading . . .
  </p>
  <p v-else-if="error">
    {{ 
      error.status === 404
        ? "Game not found!"
        : "Something went wrong!"
    }}
  </p>

  <article v-else>
    <div class="content__cover">
      <img
        :src="featuredImg"
        alt="Description of the image"
        width="800"
        height="450"
        fetchpriority="high"
        class="content__image"
      />
      <h1 class="content__title">{{ game?.title }}</h1>
    </div>
    <div class="content__summaries">
      <p v-if="game?.description">{{  game?.description }}</p>
      <p>
        Average Rating: <strong>{{ averageRating }}</strong>
      </p>
      <p>
        Developer: <strong>{{ game?.developer.name || "Anonymous" }}</strong>
      </p>
      <p v-if="game?.genre && game?.genre.name">
        Genre: <strong>{{ game?.genre.name }}</strong>
      </p>
    </div>
    <div class="review-section">
      <h2 class="review-section__heading">Reviews ({{ game?.reviews.length }})</h2>
      <p v-if="game?.reviews.length === 0">No reviews yet.</p>
      <ul v-else class="review-section__lists">
        <li v-for="review in game?.reviews" :key="review.id" class="review-section__list">
          <p>
            <strong>{{ review?.user.username || "Anonymous" }}</strong>
            ({{  review?.rating }} / 10)
          </p>
          <p>{{ review?.review_text || "No message." }}</p>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped lang="scss">
@use "~/assets/variables" as *;

.back-link {
  margin-bottom: $spacing-md;

  a {
    color: $primary-color;
  }
}

.content__cover {
  position: relative;
  margin-bottom: $spacing-md;
}

.content__image {
  display: block;
  width: 100%;
  height: auto;
}

.content__title {
  position: absolute;
  background: rgba(0,0,0,0.8);
  font-size: clamp(1.25rem, -0.523rem + 3.636vw, 2.75rem);
  padding: $spacing-md;
  color: #fff;
  width: 100%;
  line-height: 1;
  margin: 0;
  bottom: 0;
  left: 0;
}

.content__summaries {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.review-section {
  margin-top: $spacing-lg;

  &__heading {
    font-size: clamp(1.125rem, 0.977rem + 0.303vw, 1.25rem);
    margin-bottom: $spacing-sm;
  }

  &__lists {
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;
  }

  &__list {
    border-bottom: 1px solid $border-color;
    padding-bottom: $spacing-sm;
    display: flex;
    gap: 5px;
    flex-direction: column;
  }
}
</style>