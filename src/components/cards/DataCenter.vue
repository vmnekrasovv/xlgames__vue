<script setup>

  const props = defineProps({
    dataCenter: {
      type: Object,
      required: true
    },
    viewType: String
  })


</script>

<template>

  <div class="data-center__item">
    <div class="data-center__name">{{ dataCenter.name }}</div>
    <div v-if="viewType == 'page'" class="data-center__text">{{ dataCenter.text }}</div>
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

    &__name,
    &__text {
      font: var(--text-size-m);
    }       

    &__name {
      color: var(--color-orange);
      font-weight: 600;
      margin-bottom: 10px;
    }

    &__text {
      line-height: 1.77;
    }

  }

</style>

<style lang="scss">
  /* section */

  .section-data-center {

    .data-center {

      padding: 20px 32px;
      border: 2px solid var(--color-grey-light);
      border-radius: 16px;

      &__item {
        padding-bottom: 15px;
        margin-bottom: 15px;

         &:last-child {
          padding-bottom: 0;
          margin-bottom: 0;
          border-bottom: none;
        }
      }

      &__name {
        margin-bottom: 0px;
      }
    }
  }

/* page */

  .section-page {
    .data-center {
      border: none;
      padding: 0;
      margin-bottom: 52px;
    }
  }
  
</style>