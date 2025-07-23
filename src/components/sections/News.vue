<script setup>

  import { ref } from 'vue'

  import News from '@/components/cards/News.vue'


  const news = ref([
    { 
      id: 1,
      image: 'images/news/1.jpg', 
      title: 'News name', 
      date: '12.01.2025' 
    },
    { 
      id: 2,
      image: 'images/news/2.jpg', 
      title: 'News name', 
      date: '12.01.2025' 
    },
    { 
      id: 3,
      image: 'images/news/3.jpg', 
      title: 'News name', 
      date: '12.01.2025' 
    }
  ])

</script>

<template>

 <section class="section section-news">
    <div class="container">
      <div class="section-top">
        <div class="section-title">News</div>
        <router-link to="/news-list" class="section-link">
          <span>See all</span>
          <i class="arrow arrow-right"></i>
        </router-link>
      </div>
      
      <div class="news x-scroll">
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

    .news {

      @media (min-width: 451px) and (max-width: 1200px) {
        scroll-snap-type: x mandatory;
        overflow-x: scroll;
        padding-bottom: 20px;
        gap: 20px;
      }
    }

    .news.x-scroll {

      @media (max-width: 450px) {
        scroll-snap-type: none;
        overflow: unset;
      }
      
      @media (max-width: 450px) {
        scrollbar-width: thin;
        scrollbar-color: var(--color-dark) var(--color-dark);
      }/* для Chrome/Edge/Safari */
      
      &::-webkit-scrollbar {

        @media (max-width: 450px) {
          height: 10px;
            width: 4px;
        }
       
      }
      &::-webkit-scrollbar-track {

        @media (max-width: 450px) {
          background-color: var(--color-dark);
        }
        
      }

      &::-webkit-scrollbar-thumb {

        @media (max-width: 450px) {
          background-color: var(--color-dark);
          border-radius: 0px;
            border: 4px solid var(--color-dark);
        }
        
      }
    } /* news.xscroll */

  } /* section-news */


  .news {

    display: flex;
    justify-content: space-between;
    gap: 32px;

    @media (max-width: 450px) {
      flex-direction: column;
    }

  } /* news */

</style>