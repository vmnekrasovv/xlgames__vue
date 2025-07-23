<script setup>

  defineProps({
    dataCenter: {
      type: Object,
      required: true
    }
  })

</script>

<template>

  <div class="data-center__item">
    <div class="data-center__title">{{ dataCenter.name }}</div>
    <div class="data-center__location">{{ dataCenter.location }}</div>
  </div>

</template>

<style scoped lang="scss">
  
  .data-center {

    &__item {
      padding-bottom: 20px;
      margin-bottom: 20px;
      border-bottom: 1px solid var(--color-grey);

      &:last-child {
        padding-bottom: 0;
        margin-bottom: 0;
        border-bottom: none;
      }
    }

    &__title,
    &__location {
      font: var(--text-size-m);
    }       

    &__title {
      color: var(--color-orange);
      font-weight: 600;
      margin-bottom: 4px;
    }

  }

</style>