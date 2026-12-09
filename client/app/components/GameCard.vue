<script setup lang="ts">
const props = defineProps<{ game: GameWithStats }>();

const FALLBACK_IMG = "/placeholder-image.png"

const thumbnailImg = computed(() => 
  props.game.images.find(img => img.image_type === "Cover")?.image_url || FALLBACK_IMG
)
</script>

<template>
  <article class="card">
    <img
      :src="thumbnailImg"
      alt="Descriptive text of the image"
      width="300"
      height="400"
      loading="lazy"
      class="card__img"
    />
    <h2 class="card__title">
      <NuxtLink :to="`/games/${game.id}`" class="card__link">
        {{ game.title }}
      </NuxtLink>
    </h2>
    <div class="card__contents">
      <p>Release on: {{ formatDate(game.release_date) }}</p>
      <p>Genre: {{ game.genre.name }}</p>
      <p>
        Rating: 
        {{ game.average_rating ? game.average_rating.toFixed(1) + " / 10" : "No Rating" }}
      </p>
      <p>
        Total Reviews: 
        {{ game.total_reviews }}
      </p>
    </div>
  </article>
</template>

<style scoped lang="scss">
@use "~/assets/variables" as *;

.card {
  position: relative;
  border: 1px solid $border-color;
  border-radius: 4px;

  &__img {
    display: block;
    width: 100%;
    height: auto;
  }

  &__link {
    color: $primary-color;
  }
  
  &__link::after {
  content: "";
  position: absolute;
  inset: 0;
}

  &__title {
    font-size: clamp(1rem, 0.852rem + 0.303vw, 1.125rem);
    padding: $spacing-sm 10px;
  }

  &__contents {
    display: flex;
    flex-direction: column;
    gap: $spacing-xs;
    padding: 0 10px $spacing-sm;

    p {
      font-size: clamp(0.875rem, 0.727rem + 0.303vw, 1rem);
    }
  }
}
</style>