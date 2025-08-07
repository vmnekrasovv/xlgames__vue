<script setup>

  import { ref } from 'vue'
  import { vpnData } from '@/data/vpn'
  import { vpnTariffsData } from '@/data/vpn_tariffs'

  import Vpn from '@/components/cards/Vpn.vue'
  import VpnTariff from '@/components/cards/VpnTariff.vue'
 
  const vpn = ref(vpnData)
  const vpnTariffs = ref(vpnTariffsData)

</script>

<template>

  <section class="section section-page">
    
    <div class="container">
      
      <div class="section section-top">
        
        <h1 class="section-title">VPN - for gamers</h1>

      </div>

      <p class="section-text">
          Modern online games require not only powerful hardware, but also a stable and uninterrupted connection. Our VPN service for gamers is designed to help you achieve peak performance under any network conditions.
        </p>

      <p class="section-text">
        What our VPN offers?
      </p>

      <div class="vpn">
        <Vpn
          v-for="vpnItem in vpn" 
          :key="vpnItem.id"
          :vpnItem="vpnItem"
        />
      </div>


      <h2>Tariffs</h2>

      <div class="vpn-tariffs is-scrollable-m">
        <VpnTariff 
          v-for="vpnTariff in vpnTariffs"
          :key="vpnTariff.id"
          :vpnTariff="vpnTariff"
        />
      </div>

    </div> <!-- /container -->
  </section>

</template>

<style scoped lang="scss">
  
  .vpn {
    border: none;
    padding: 0;
    margin-bottom: 52px;
  }


  .vpn-tariffs {

    display: flex;
    gap: 32px;

    @media (max-width: 375px) {
      flex-wrap: wrap;
    }

  }

</style>