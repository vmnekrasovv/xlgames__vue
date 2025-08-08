<script setup>
import { ref, computed, watch } from 'vue'
import { dedicatesData } from '@/data/dedicates'
import Dedicated from '@/components/cards/Dedicated.vue'
import CustomSelect from '@/components/ui/CustomSelect.vue'

const dedicates = ref(dedicatesData)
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
  availableCPUs.value = ['Any CPU', ...new Set(dedicates.value.map(item => item.cpu))]
  availableCountries.value = ['Any Country', ...new Set(dedicates.value.map(item => item.country))]
}

// Вычисление доступных опций на основе текущих фильтров
const updateAvailableOptions = () => {
  // Фильтрация для CPU
  if (selectedCountry.value !== 'Any Country') {
    const countryFiltered = dedicates.value.filter(item => 
      selectedCountry.value === 'Any Country' || item.country === selectedCountry.value
    )
    availableCPUs.value = ['Any CPU', ...new Set(countryFiltered.map(item => item.cpu))]
  } else {
    availableCPUs.value = ['Any CPU', ...new Set(dedicates.value.map(item => item.cpu))]
  }

  // Фильтрация для стран
  if (selectedCPU.value !== 'Any CPU') {
    const cpuFiltered = dedicates.value.filter(item => 
      selectedCPU.value === 'Any CPU' || item.cpu === selectedCPU.value
    )
    availableCountries.value = ['Any Country', ...new Set(cpuFiltered.map(item => item.country))]
  } else {
    availableCountries.value = ['Any Country', ...new Set(dedicates.value.map(item => item.country))]
  }
}

// Фильтрация данных для таблицы
const filteredDedicates = computed(() => {
  return dedicates.value.filter(item => {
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
        <div class="section-title">Dedicates servers</div>
      </div>

      <div class="dedicates">
        <p class="dedicates__text">
          Dedicated servers powered by Intel Core and AMD Ryzen processors are available in US (New York, Miami, Los Angeles), Europe (Germany, France, Finland, Great Britain, Poland), Canada and CIS regions, optimized for gaming. Configurations include both non-overclocked setups and overclocked setups with liquid cooling for unmatched performance. The dedicated server service provides a physical server exclusively for one client. It is ideal for high-load projects requiring maximum single-thread performance and for projects that prefer not to share resources with others. By renting a dedicated server from XLGAMES.GG, you gain full remote access to the machine as well as a convenient control panel for managing game servers.
        </p>

        <div class="dedicates__selects">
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
        <table class="dedicates-table">
          <thead>
            <tr>
              <th>CPU</th>
              <th>GHz</th>
              <th>Memory</th>
              <th>Hard drive</th>
              <th>Country</th>
              <th>Starting</th>
              <th></th>
            </tr>
          </thead>
          
          <tbody>
            <Dedicated 
              v-for="dedicated in filteredDedicates" 
              :key="dedicated.id" 
              :dedicated="dedicated"
            />
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style lang="scss">

.dedicates {
  tr th,
  tr td {
    text-align: center;
  }
}

.dedicates__selects {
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

  
.dedicates {
  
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

} // dedicates


</style>