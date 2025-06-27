<template>
  <div class="services-item">
    <div class="services-item__title">{{ service.title }}</div>
    <p class="services-item__text">{{ service.text }}</p>
    <router-link :to="service.link" class="button button-arrow"></router-link>
  </div>
</template>

<script setup>
defineProps({
  service: {
    type: Object,
    required: true
  }
})
</script>