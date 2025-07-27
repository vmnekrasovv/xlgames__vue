<script setup>

  import { ref, computed } from 'vue'
  import { dataCentersData } from '@/data/data_centers'
  import { dataCentersFeaturesData } from '@/data/data_centers_features'

  import DataCenter from '@/components/cards/DataCenter.vue'
  import DataCentersFeature from '@/components/cards/DataCentersFeature.vue'

  const dataCenters = ref(dataCentersData)
  const dataCentersFeatures = ref(dataCentersFeaturesData)

  const props = defineProps({
    viewType: String
  })

</script>

<template>

  <section 
    class="section" 
    :class="viewType == 'section' ? 'section-data-center' : 'section-page'">
    
    <div class="container">
      
      <div 
        :class="viewType == 'section' ? 'section-left' : 'section-top'">
        
        <div class="section-title">Data center</div>

        <p class="text-size-l" v-if="viewType == 'section'">
          We host our equipment in state-of-the-art data centers around the world, with a minimum Tier 3 rating, ensuring continuous availability of your services with an SLA of 99.982%.
        </p>

        <router-link 
          v-if="viewType == 'section'"
          to="/data-centers" 
          class="button">Learn more
        </router-link>
      </div>

      <p class="section-text" v-if="viewType == 'page'">
        <span v-if="viewType == 'section'">
          We host our equipment in state-of-the-art data centers around the world, with a minimum Tier 3 rating, ensuring continuous availability of your services with an SLA of 99.982%.
        </span>
        <span v-else>
          Our hosting equipment is located in modern data centers throughout Europe, Asia and the USA. All data centers are certified to a reliability level of at least Tier-3, which guarantees backup power supply, network infrastructure and the ability to perform maintenance without disconnecting all components of the facility. Offering services worldwide, we give our clients the opportunity to choose the nearest region, guaranteeing minimal ping and network latency.
        </span>
      </p>

      <div :class="viewType == 'section' ? 'section-right' : false">
        <div class="data-center">
          <DataCenter
            v-for="dataCenter in dataCenters" 
            :key="dataCenter.id"
            :dataCenter="dataCenter"
            :viewType="viewType"
          />
        </div>
      </div> <!-- /section-right -->

      <div class="data-centers-features" v-if="viewType == 'page'">
        <dataCentersFeature 
          v-for="dataCentersFeature in dataCentersFeatures" 
          :key="dataCentersFeature.id"
          :dataCentersFeature="dataCentersFeature"
        />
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

/* page */

  .section-page {
  
    margin-bottom: 135px;

    @media (max-width: 576px) {
      margin-bottom: 80px;
    }

    .section-text {
      font: var(--text-size-l);
      margin-bottom: 45px;
    }
  }


</style>