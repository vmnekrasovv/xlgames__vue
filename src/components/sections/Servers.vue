<script setup>

  import { ref, computed } from 'vue'
  import { serversData } from '@/data/servers'

  import Server from '@/components/cards/Server.vue'
  import Filters from '@/components/ui/Filters.vue'

  const servers = ref(serversData)

  defineProps({
    viewType: String
  })

  // Пример обработчиков в родителе
  const activeCategory = ref('all')
  const searchText = ref('')

  // Обработчики событий из дочернего компонента
  function handleTabChange(tab) {
    activeCategory.value = tab
  }

  function handleSearch(query) {
    searchText.value = query
  }

  // Фильтруем серверы
  const filteredServers = computed(() => {
    
    return servers.value.filter(server => {
      
      // Проверка по категории
      const matchesCategory = activeCategory.value === 'all' || server.category === activeCategory.value
      
      // Проверка по поисковому запросу
      const matchesSearch = server.title.toLowerCase().includes(searchText.value.toLowerCase())
      
      return matchesCategory && matchesSearch

    })

  })


</script>

<template>
  <section class="section" :class="viewType == 'section' ? 'section-servers' : 'section-page'">
    <div class="container">
      
      <div class="section-top">
        <div class="section-title">Game servers</div>
        <router-link v-if="viewType == 'section'" to="/servers" class="section-link">
          <span>See all</span>
          <i class="arrow arrow-right"></i>
        </router-link>
      </div>

      <Filters 
        :viewType="viewType"
        @tab-change="handleTabChange"
        @search="handleSearch"
      />

      <!-- Исправленное отображение серверов -->
      <div class="servers" :class="viewType == 'section' ? 'is-scrollable-m' : false">
        <Server 
          v-for="server in filteredServers"
          :key="server.id"
          :server="server"
        />
      </div>
      
    </div>
  </section>
</template>

<style scoped lang="scss">

.servers {

  --gap: 26px;
  
  display: flex;
  gap: var(--gap);
  flex-wrap: wrap;

  @media (max-width: 576px) {
    flex-direction: column;
    align-items: center;
  }

  &.is-scrollable-m {

    flex-direction: row;
    flex-wrap: nowrap;

  }

} 

</style>