<script setup>
  
  defineProps({
    news: {
      type: Object,
      required: true
    }
  })

</script>

<template>
  <router-link
    :to="{ name: 'news-detail', params: { id: news.id } }" 
    class="news-item"
  >
    <img :src="news.image" :alt="news.title" class="news-item__image">
    <div class="news-item__info">
      <div class="news-item__title">{{ news.title }}</div>
      <div class="news-item__date">{{ news.date }}</div>
    </div>
  </router-link>
</template>

<style scoped lang="scss">
  
  .news-item {
      
    overflow: hidden;
    position: relative;
    border-radius: 16px;
    width: 362px;
    height: 264px;
    flex: 0 0 362px;
    border: 2px solid transparent;
    transition: .2s border;

    @media (max-width: 450px) {
      width: 100%;
      height: 264px;
      flex: 0 0 264px;
    }

    &:hover {
      border-color: var(--color-orange);
    }

    &__image {
      width: 100%;
      height: 100%;
      object-fit: cover;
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

    &__date {
      font: var(--text-size-m);
      text-shadow: 1px 1px #111;
    }
  }

</style>

<style lang="scss">
  
  .page-news-list {

    .news {

      &-item {
        display: block;
        width: calc(50% - 16px);
        flex: 0 0 calc(50% - 16px);

        @media (max-width: 576px) {
          flex: 0 0 100%;
          width: 100%;
        }

        &__image {
          object-position: top;
        }
        
      } /* news-item */
    } /* news */
  } /* page-news-list */

</style>