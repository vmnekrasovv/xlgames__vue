<script setup>

  import { ref } from 'vue'
  import { servicesData } from '@/data/services'

  import Service from '@/components/cards/Service.vue'

  const services = ref(servicesData)

</script>

<template>
   <!-- Services Section -->
    <section class="section section-services">
      <div class="container">
        <div class="services">
          <Service
            v-for="service in services"
            :key="service.id"
            :service="service"
          />
        </div>
      </div>
    </section>
</template>

<style scoped lang="scss">
  
.services {

  display: flex;
  gap: 32px;
  flex-wrap: wrap;

}

</style>