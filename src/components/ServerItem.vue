<template>
  <router-link :to="server.link || './server.html'" class="servers-item">
    <img :src="server.image" :alt="server.title" class="servers-item__image">
    <div class="servers-item__info">
      <div class="servers-item__title">{{ server.title }}</div>
      <div class="servers-item__price">{{ server.price }}</div>
    </div>
  </router-link>
</template>

<script setup>
defineProps({
  server: {
    type: Object,
    required: true
  }
})
</script>