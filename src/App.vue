<template>
  <div class="page">

    <HeaderComp />
    <router-view />
    <FooterComp />

  </div>
</template>

<script setup>
  import HeaderComp from '@/components/layout/HeaderComp.vue'
  import FooterComp from '@/components/layout/FooterComp.vue'
</script>

<style scoped>

</style>