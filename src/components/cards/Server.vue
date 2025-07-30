<script setup>

  defineProps({
    server: {
      type: Object,
      required: true
    }
  })

</script>

<template>
  <router-link
    :to="{ name: 'server-detail', params: { id: server.id } }" 
    class="servers-item"
  >
    <img :src="server.image" :alt="server.title" class="servers-item__image">
    <div class="servers-item__info">
      <div class="servers-item__title">{{ server.title }}</div>
      <div class="servers-item__price">{{ server.price }}</div>
    </div>
  </router-link>
</template>

<style scoped lang="scss">
  
  .servers-item {

    width: 268px;
    overflow: hidden;
    position: relative;
    border-radius: 16px;
    border: 2px solid transparent;
    transition: .2s border;
    scroll-snap-align: start;
    cursor: pointer;
    display: block;

    &:hover {
      border-color: var(--color-orange);
    }

    @media (max-width: 1220px) {
        width: calc((100% - (var(--gap) * 2)) / 3);     
    }

    @media (max-width: 990px) {
        width: calc((100% - var(--gap)) / 2);
    }

    @media (max-width: 576px) {
      width: 100%;
    }

    &__image {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
      object-position: top;
    }

    &__info {
      position: absolute;
      bottom: 0px;
      left: 0px;
      width: 100%;
      height: 70px;
      color: #fff;
      padding: 10px 10px 20px 20px;
      background: rgba(0, 0, 0, 0.7);
    }

    &__title {
      font: var(--text-size-m);
      font-weight: 600;
      margin-bottom: 8px;
      text-shadow: 1px 1px #111;
    }

    &__price {
      font: var(--text-size-m);
      text-shadow: 1px 1px #111;
    }
    
  } /*item*/

  .servers.is-scrollable-m {

    .servers-item {
      width: 268px;
      flex: 0 0 268px;    
    }
  }

</style>