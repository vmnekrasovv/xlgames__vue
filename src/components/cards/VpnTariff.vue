<script setup>

  import {defineProps} from 'vue'

  const props = defineProps({
    vpnTariff: {
      type: Object,
      required: true
    }
  })


</script>

<template>

  <a :href="'#' + vpnTariff.name" class="vpn-tariffs__item box">
    <h3 class="vpn-tariffs__name">{{ vpnTariff.name }}</h3>
    <div class="vpn-tariffs__price">{{ vpnTariff.price }}</div>
    <div class="vpn-tariffs__spec">
      <div v-for="vpnTariffSpec in vpnTariff.spec">{{ vpnTariffSpec }}</div>
    </div>
    <span class="vpn-tariffs__discount">{{ vpnTariff.discount }}</span>
    <button class="button">Order now</button>
  </a>

</template>

<style scoped lang="scss">
  
  .vpn-tariffs {

    &__item {
      width: 264px;
      min-height: 264px;
      flex: 0 0 264px;
      display: flex;
      flex-direction: column;
      align-items: center;

      @media (max-width: 375px) {
        width: 100%;
        flex: 0 0 100%;
      }
    }

    &__name {
      flex: 1;
      font: 22px/25px 'Inter';
      font-weight: 600;
      margin-bottom: 25px;
      text-align: center;
    }

    &__price {
      flex: 1;
      font: 15px/17px 'Inter';
      text-align: center;
      margin-bottom: 32px;
    }

    &__spec {
      font: var(--text-size-s);
      margin-bottom: 20px;

      div {
        margin-bottom: 5px;
      }
    }

    &__discount {
      font: var(--text-size-m);
      margin-bottom: 20px;
      text-align: center;
      color: var(--color-orange);
    }

    &__button {
      flex: 2;
      display: flex;
        justify-content: center;
        align-items: flex-end;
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