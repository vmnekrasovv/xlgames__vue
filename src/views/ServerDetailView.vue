<script setup>

  import { ref, computed } from 'vue'
  import { useRoute } from 'vue-router'
  import { serversData } from '@/data/servers'

  const route = useRoute()
  const serverId = route.params.id

  // Находим сервер по ID
  const server = computed(() => {
    return serversData.find(s => s.id === serverId) || {
      title: 'Server not found',
      description: 'The requested server does not exist',
      specs: [],
      hostingItems: []
    }
  })

</script>

<template>
  <main class="main-content">
    <section class="section section-page section-server">
      <div class="container">
        <!-- Кнопка назад -->
        <div class="section-top">
          <router-link to="/servers" class="section-title">
           <!--  <BackArrow /> -->
           <i class="arrow arrow-left"></i>
            <span>«{{ server.title }}» Game Server</span>
          </router-link>
        </div>

        <div class="server">
          <!-- Адаптивное изображение -->
          <picture>
            <source 
              :srcset="server.mobileImage || server.image" 
              media="(max-width: 685px)" 
            />
            <img
              :src="server.image"
              :alt="server.title"
              class="server__image"
            />
          </picture>

          <!-- Блок со спецификациями -->
          <div class="server-info">
            <div 
              v-for="(spec, index) in server.specs" 
              :key="index"
              class="server-info__element"
            >
              <span class="server-info__name">{{ spec.name }}</span>
              <span class="server-info__value">{{ spec.value }}</span>
            </div>

            <!-- Кнопка заказа -->
            <div class="server-info__element">
              <span class="server-info__name">{{ server.price }}</span>
              <a href="#order-now" class="server-info__value button">Order now</a>
            </div>
          </div>

          <!-- Описание сервера -->
          <div class="server-description">
            <p 
              v-for="(item, index) in server.description"
              :key="index"
            >{{ item }}</p>
          </div>

          <!-- Преимущества хостинга -->
          <div class="hosting">
            <div 
              v-for="(item, index) in server.hostingItems" 
              :key="index"
              class="hosting__item"
            >
              {{ item }}
            </div>
          </div> <!-- /hosting -->

        </div> <!-- /server -->

      </div> <!-- /container -->
    </section>
  </main>
</template>

<style scoped lang="scss">

.server {

  display: flex;
  flex-wrap: wrap;
  gap: 52px;

  &__image {
    width: 264px;
    height: 264px;
    border-radius: 16px;
    display: block;


    @media (max-width: 685px) { 
      width: 100%;
      height: auto;

    }
  }

  &-info {

    display: flex;
    flex-direction: column;
    gap: 12px;

    &__element {
      display: flex;
      align-items: center;
      gap: 90px;

      &:last-child {
        gap: 70px;
        margin-top: 20px;
        padding-top: 32px;
        border-top: 1px solid var(--color-grey);
      }
    }

    &__name {
      font-weight: 600;
      min-width: 100px;
    }
    &__value {
      text-align: left;
    }
  } /*info*/ 

  &-description {
    line-height: 24px;
  }
}
</style>