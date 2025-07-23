<script setup>

  import { ref } from 'vue'

  import ServerCard from '@/components/cards/ServerCard.vue'
  
  //import AppArrow from '@/components/ui/AppArrow.vue'


  const servers = ref([
    { 
      id: 1,
      title: '7 Days',
      price: 'Starting at $15',
      image: 'images/games/1.jpg', 
      link: '/servers/7days'
    },
    { 
      id: 2,
      title: 'Battlefield',
      price: 'Starting at $15',
      image: 'images/games/2.jpg', 
      link: '/servers/battlefield'
    },
    { 
      id: 3,
      title: 'Minecraft',
      price: 'Starting at $15',
      image: 'images/games/3.jpg', 
      link: '/servers/minecraft'
    },
    { 
      id: 4,
      title: 'Conan',
      price: 'Starting at $15',
      image: 'images/games/4.jpg', 
      link: '/servers/conan'
    }
  ])

</script>

<template>
  <section class="section section-servers">
    <div class="container">
      <div class="section-top">
        <h2 class="section-title">Game servers</h2>
        <router-link to="/servers" class="section-link">
          <span>See all</span>
          <i class="arrow arrow-right"></i>
        </router-link>
      </div>
      
      <div class="servers x-scroll">
        <ServerCard 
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

} /*servers*/

.servers.x-scroll {

  flex-direction: row;
  flex-wrap: nowrap;

  .servers-item {
    width: 268px;
    flex: 0 0 268px;
  }
}  /*servers.x-scroll*/

.servers {

  @media (max-width: 375px) {
    scrollbar-width: thin;
    scrollbar-color: var(--color-dark) var(--color-dark);
  }
}

/* для Chrome/Edge/Safari */
.servers::-webkit-scrollbar {

  @media (max-width: 375px) {
    height: 10px;
      width: 4px;
  }
 
}
.servers::-webkit-scrollbar-track {

  @media (max-width: 375px) {
    background-color: var(--color-dark);
  }
  
}

.servers::-webkit-scrollbar-thumb {

  @media (max-width: 375px) {
    background-color: var(--color-dark);
    border-radius: 0px;
      border: 4px solid var(--color-dark);
  }
  
}

</style>