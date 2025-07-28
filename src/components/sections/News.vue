<script setup>

  import { ref } from 'vue'
  import { newsData } from '@/data/news'

  import News from '@/components/cards/News.vue'

  const news = ref(newsData)

  const props = defineProps({
    viewType: String
  })

</script>

<template>

 <section class="section" :class="viewType == 'section' ? 'section-news' : 'section-page page-news-list'">
    <div class="container">
      
      <div class="section-top">
        <div class="section-title">News</div>
        <router-link 
          to="/news"
          class="section-link"
          v-if="viewType == 'section'"
        >
          <span>See all</span>
          <i class="arrow arrow-right"></i>
        </router-link>
      </div>
      
      <div class="news" :class="viewType == 'section' ? 'is-scrollable' : false">
        <News 
          v-for="newsItem in news" 
          :key="newsItem.id"
          :news="newsItem"
        />
      </div>
    </div>
  </section>

</template>

<style scoped lang="scss">
  
  .section-news {

    .container {
      margin-bottom: 130px;

      @media (max-width: 576px) {
        margin-bottom: 80px;
      }
    }

  } /* section-news */

  .news {

    display: flex;
    justify-content: space-between;
    gap: 32px;

    @media (max-width: 450px) {
      flex-direction: column;
    }

  } /* news */


/* страница списка новостей */

  .page-news-list {
  
    .news {
      flex-wrap: wrap;
    }
  }

/* страница детального просмотра новости */

  .page-news {

    .section .container {
      max-width: 600px;

      .section-title {
        gap: 32px;
      }
    }

    .news-image {
      display: block;
      width: 100%;
      margin-bottom: 32px;
      border-radius: 16px;
      height: 264px;
        object-fit: cover;
        object-position: top;
    }

    .news-text {
      font-size: 14px;
      line-height: 24px;
    }

  } /* page-news */

</style>