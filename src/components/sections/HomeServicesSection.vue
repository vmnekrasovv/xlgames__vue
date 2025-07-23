<script setup>

  import { ref } from 'vue'

  import ServiceCard from '@/components/cards/ServiceCard.vue'


  const services = ref([
    {
      id: 1,
      title: 'Dedicates servers',
      text: 'A dedicated hosting service, dedicated server, or managed hosting service is a type of Internet hosting in which the client leases an entire server not shared with anyone else.',
      link: '/dedicates'
    },
    {
      id: 2,
      title: 'VPS servers',
      text: 'A dedicated hosting service, dedicated server, or managed hosting service is a type of Internet hosting in which the client leases an entire server not shared with anyone else.',
      link: '#vps'
    },
    {
      id: 3,
      title: 'Web Hosting',
      text: 'A dedicated hosting service, dedicated server, or managed hosting service is a type of Internet hosting in which the client leases an entire server not shared with anyone else.',
      link: '/web-hosting'
    },
    {
      id: 4,
      title: 'VPN',
      text: 'A dedicated hosting service, dedicated server, or managed hosting service is a type of Internet hosting in which the client leases an entire server not shared with anyone else. This is more flexible than shared hosting, as organizations have full control over the server(s), including choice of operating system, hardware, etc.',
      link: '/vpn'
    }
  ])

</script>

<template>
   <!-- Services Section -->
    <section class="section section-services">
      <div class="container">
        <div class="services">
          <ServiceCard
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