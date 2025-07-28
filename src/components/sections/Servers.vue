<script setup>

  import { ref } from 'vue'
  import { serversData } from '@/data/servers'

  import Server from '@/components/cards/Server.vue'

  const servers = ref(serversData)

  defineProps({
    viewType: String
  })


</script>

<template>
  <section class="section" :class="viewType == 'section' ? 'section-servers' : 'section-page'">
    <div class="container">
      
      <div class="section-top">
        <h2 class="section-title">Game servers</h2>
        <router-link v-if="viewType == 'section'" to="/servers" class="section-link">
          <span>See all</span>
          <i class="arrow arrow-right"></i>
        </router-link>
      </div>

      <div v-if="viewType == 'page'" class="section__tabs-search">
        <div class="section-tabs">
          <div class="section-tabs__tab active" >All</div>
          <div class="section-tabs__tab" data-tab="popular">Popular</div>
        </div>
        <label class="search-label"><input class="search" placeholder="Search" ></label>
      </div>

      <div class="servers" :class="viewType == 'section' ? 'is-scrollable-m' : false">
        
        <Server 
          v-for="server in servers"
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