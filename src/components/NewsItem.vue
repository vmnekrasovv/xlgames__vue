<template>
  <router-link to="/news" class="news-item">
    <img :src="news.image" :alt="news.title" class="news-item__image">
    <div class="news-item__info">
      <div class="news-item__title">{{ news.title }}</div>
      <div class="news-item__date">{{ news.date }}</div>
    </div>
  </router-link>
</template>

<script setup>
defineProps({
  news: {
    type: Object,
    required: true
  }
})
</script>