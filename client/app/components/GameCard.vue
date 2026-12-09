<script setup lang="ts">
const props = defineProps<{ game: GameWithStats }>();

const FALLBACK_IMG = "/placeholder-image.png"

const thumbnailImg = computed(() => props.game.images.find(img => img.image_type === "Cover")?.image_url || FALLBACK_IMG)
</script>

<template>
  <article class="card">
    <img
      :src="thumbnailImg"
      alt="Descriptive text of the image"
      width="300"
      height="400"
      loading="lazy"
    />
    <h2>
      {{ game.title }}
    </h2>
  </article>
</template>