<script setup>

  import { ref } from 'vue'

  import DataCenterCard from '@/components/cards/DataCenterCard.vue'

  const dataCenters = ref([
    { name: 'Data center name', location: 'Location' },
    { name: 'Data center name', location: 'Location' },
    { name: 'Data center name', location: 'Location' }
  ])

</script>

<template>

  <!-- Data Center Section -->
  <section class="section section-data-center">
    <div class="container">
      
      <div class="section-left">
        <div class="section-title">Data center</div>
        <p class="text-size-l">
          A web hosting service is a type of Internet hosting service that hosts websites for clients, i.e. it offers the facilities required for them to create and maintain a site and makes it accessible on the World Wide Web. Companies providing web hosting services are sometimes called web hosts.
        </p>
        <router-link to="/data-center" class="button">Learn more</router-link>
      </div>

      <div class="section-right">
        <div class="data-center">
          <DataCenterCard 
            v-for="dataCenter in dataCenters" 
            :key="dataCenter.id"
            :dataCenter="dataCenter"
          />
        </div>
      </div>

    </div>
  </section>

</template>

<style scoped lang="scss">

  .section-data-center {
    
    .container {
      display: flex;
      gap: 32px;

      @media (max-width: 990px) {
        gap: 50px;
        flex-wrap: wrap;
      }
    }

    .section-left,
    .section-right {
      flex: 1;

      @media (max-width: 990px) {
        flex-basis: 100%;
      }
    }

    .section-title {
      margin-bottom: 32px;
    }

    .text-size-l {
      margin-bottom: 32px;
    }
  }

  .data-center {

    padding: 20px 32px;
    border: 2px solid var(--color-grey-light);
      border-radius: 16px;
  }

  

</style>