<script setup>

  import {defineProps} from 'vue'

  const props = defineProps({
    vpnItem: {
      type: Object,
      required: true
    }
  })


</script>

<template>

  <div class="vpn__item">
    <div class="vpn__name">{{ vpnItem.name }}</div>
    <div class="vpn__text">{{ vpnItem.text }}</div>
  </div>

</template>

<style scoped lang="scss">
  
  .vpn {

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

  .vpn {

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
  
</style>