<template>
  <div class="page">

    <HeaderComp />
    <router-view />
    <FooterComp />

  </div>
</template>

<script setup>
  import HeaderComp from '@/components/layout/Header.vue'
  import FooterComp from '@/components/layout/Footer.vue'
</script>

<style scoped>

</style>