<script setup>
import { ref, computed, watch } from 'vue'
import { vpsData } from '@/data/vps'
import Vps from '@/components/cards/Vps.vue'
import CustomSelect from '@/components/ui/CustomSelect.vue'

const vps = ref(vpsData)
const selectedCPU = ref('Any CPU')
const selectedCountry = ref('Any Country') // Значение по умолчанию для страны

// Вычисляем активные состояния для селектов
const isCPUActive = computed(() => selectedCPU.value !== 'Any CPU')
const isCountryActive = computed(() => selectedCountry.value !== 'Any Country')

// Динамически обновляемые списки для фильтров
const availableCPUs = ref([])
const availableCountries = ref([])

// Инициализация фильтров
const initializeFilters = () => {
  availableCPUs.value = ['Any CPU', ...new Set(vps.value.map(item => item.cpu))]
  availableCountries.value = ['Any Country', ...new Set(vps.value.map(item => item.country))]
}

// Вычисление доступных опций на основе текущих фильтров
const updateAvailableOptions = () => {
  // Фильтрация для CPU
  if (selectedCountry.value !== 'Any Country') {
    const countryFiltered = vps.value.filter(item => 
      selectedCountry.value === 'Any Country' || item.country === selectedCountry.value
    )
    availableCPUs.value = ['Any CPU', ...new Set(countryFiltered.map(item => item.cpu))]
  } else {
    availableCPUs.value = ['Any CPU', ...new Set(vps.value.map(item => item.cpu))]
  }

  // Фильтрация для стран
  if (selectedCPU.value !== 'Any CPU') {
    const cpuFiltered = vps.value.filter(item => 
      selectedCPU.value === 'Any CPU' || item.cpu === selectedCPU.value
    )
    availableCountries.value = ['Any Country', ...new Set(cpuFiltered.map(item => item.country))]
  } else {
    availableCountries.value = ['Any Country', ...new Set(vps.value.map(item => item.country))]
  }
}

// Фильтрация данных для таблицы
const filteredvps = computed(() => {
  return vps.value.filter(item => {
    const cpuMatch = selectedCPU.value === 'Any CPU' || item.cpu === selectedCPU.value
    const countryMatch = selectedCountry.value === 'Any Country' || item.country === selectedCountry.value
    return cpuMatch && countryMatch
  })
})

// Следим за изменениями фильтров
watch([selectedCPU, selectedCountry], () => {
  updateAvailableOptions()
  
  // Сброс зависимых фильтров при изменении
  if (selectedCountry.value !== 'Any Country' && 
      !availableCPUs.value.includes(selectedCPU.value)) {
    selectedCPU.value = 'Any CPU'
  }
  
  if (selectedCPU.value !== 'Any CPU' && 
      !availableCountries.value.includes(selectedCountry.value)) {
    selectedCountry.value = 'Any Country'
  }
})

// Инициализация при монтировании
initializeFilters()
</script>

<template>
  <section class="section section-page">
    <div class="container">

      <div class="section-top">
        <div class="section-title">Cloud Servers (VPS)</div>
      </div>

      <div class="vps">
        <p class="vps__text">
          XLGAMES.GG Cloud VPS are powered by AMD EPYC, Intel Xeon GOLD processors, and the incredibly powerful Ampere Altra (ARM64). The cloud server (VPS) service is ideal for application development and testing, hosting websites and applications as well as running applications that do not require the power of a dedicated server, all at an affordable price. Our VPS servers support the installation of Linux and Windows Server operating systems, as well as custom OS setups. Our cloud servers offer highly reliable VPS solutions with guaranteed high availability, data redundancy, snapshots, and backups.
        </p>

        <div class="vps__selects">
          <!-- CPU Filter -->
          <CustomSelect 
            v-model="selectedCPU"
            :options="availableCPUs"
            placeholder="Any CPU"
            :active="isCPUActive"
          />

          <!-- Country Filter -->
          <CustomSelect 
            v-model="selectedCountry"
            :options="availableCountries"
            placeholder="Any Country"
            :active="isCountryActive"
          />

        </div>

        <!-- Dynamic Table -->
        <table class="vps-table">
          <thead>
            <tr>
              <th>CPU</th>
              <th>Cores</th>
              <th>Memory</th>
              <th>Hard drive</th>
              <th>Country</th>
              <th>Starting</th>
              <th></th>
            </tr>
          </thead>
          
          <tbody>
            <Vps 
              v-for="vps in filteredvps" 
              :key="vps.id" 
              :vps="vps"
            />
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style lang="scss">

.vps-table {
  tr th,
  tr td {
    text-align: center;
  }
}
.vps__selects {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  
  .button--outline {
    background: transparent;
    border: 1px solid var(--color-orange);
    color: var(--color-orange);
    padding: 8px 16px;
    margin-left: auto;
    
    &:hover {
      background: var(--color-orange);
      color: white;
    }
  }
}
</style>

<style lang="scss">
.text-center {
  text-align: center;
  padding: 20px;
  font-style: italic;
  color: #666;
}
</style>

<style lang="scss">

  
.vps {
  
  &__text {
    font: var(--text-size-l);
    margin-bottom: 52px;
  }

  &__selects {

    display: flex;
    gap: 12px;
    margin-bottom: 52px;

    @media (max-width: 576px) {
      flex-wrap: wrap;
    }

    .select {

      width: 250px;

      @media (max-width: 576px) {
        width: 100%;
      }

      &__input {
        width: 100%;
      }

      &__value {
        padding-right: 20px;
      }
    }
  } // __selects


  &-table {

    border: 2px solid var(--color-orange);
    border-radius: var(--border-radius);

    // border-spacing: 64px 0;
    border-spacing: 50px 0;
    width: 100%;

    @media (max-width: 1200px) {
      border-spacing: 25px 0;
    }

    @media (max-width: 990px) {
      border-spacing: 15px 0;
    }

    @media (max-width: 800px) {
      border-spacing: 12px 0;
    }

    @media (max-width: 768px) {
      
      thead {
        display: none;
      }

      td:nth-child(2),
      td:nth-child(3),
      td:nth-child(4),
      td:nth-child(5) {
        display: none;
      }

      td:last-child  {
        text-align: right;
      }
    }

    th {
      font-weight: 600;
      text-align: left;
    }

    th, td {
      height: 64px;
      vertical-align: center;

      @media (max-width: 990px) {
        font-size: 14px;
      }
    }


    .button {
      width: 104px;
      height: 32px;
      padding: 0;
      border-color: transparent;

      &:hover {
         border-color: var(--color-orange);
         background: transparent;
         color: var(--color-orange);
      }

      @media (max-width: 990px) {
        width: 90px;
        height: 30px;
        font-size: 12px;
      }

      @media (max-width: 800px) {
        width: 80px;
        height: 30px;
        font-size: 12px;
      }
    }
  }

} // vps


</style>