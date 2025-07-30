<script setup>

  import { ref, computed } from 'vue'
  import { useRoute } from 'vue-router'
  import { newsData } from '@/data/news'

  const route = useRoute()
  const newsId = route.params.id

  // Находим сервер по ID
  const news = computed(() => {
    return newsData.find(n => n.id === newsId) || {
      title: 'News not found'
    }
  })

</script>

<template>
  <main class="main-content">
    <section class="section section-page page-news">
      <div class="container">
        <!-- Кнопка назад -->
        <div class="section-top">
          <router-link to="/news" class="section-title">
           <!--  <BackArrow /> -->
           <i class="arrow arrow-left"></i>
            <span>{{ news.title }}</span>
          </router-link>
        </div>

        <div class="news-container">

          <picture>
            <source 
              :srcset="news.mobileImage || news.image" 
              media="(max-width: 685px)" 
            />
            <img
              :src="news.image"
              :alt="news.title"
              class="news-image"
            />
          </picture>

          <div class="news-date">{{ news.date }}</div>

          <p class="news-text" v-for="newsText in news.text">
            {{ newsText }}
          </p>

        </div> <!-- /new-container -->

      </div> <!-- /container -->
    </section>
  </main>
</template>

<style scoped lang="scss">

  .page-news {

    .container {
      max-width: 900px;

      .section-title {
        gap: 32px;
      }
    }

    .news-image {
      display: block;
      width: 100%;
      margin-bottom: 15px;
      border-radius: 16px;
      height: 350px;
        object-fit: cover;
        object-position: top;
    }

    .news-date {
      text-align: center;
      font-size: 13px;
      color: #777;
      margin-bottom: 32px;
    }

    .news-text {
      font-size: 15px;
      line-height: 25px;
    }

  }

</style>