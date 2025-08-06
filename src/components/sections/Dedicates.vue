<script setup>
import { ref, computed, watch } from 'vue'
import { dedicatesData } from '@/data/dedicates'
import Dedicated from '@/components/cards/Dedicated.vue'
import CustomSelect from '@/components/ui/CustomSelect.vue'

const dedicates = ref(dedicatesData)
const selectedCPU = ref('Any CPU')
const selectedCountry = ref('')

const props = defineProps({
  viewType: String
})

// Динамически обновляемые списки для фильтров
const availableCPUs = ref([])
const availableCountries = ref([])

// Инициализация фильтров
const initializeFilters = () => {
  availableCPUs.value = ['Any CPU', ...new Set(dedicates.value.map(item => item.cpu))]
  availableCountries.value = [...new Set(dedicates.value.map(item => item.country))]
}

const updateAvailableOptions = () => {
  // Кешируем данные
  const allItems = dedicates.value
  
  // Фильтрация для CPU
  availableCPUs.value = selectedCountry.value
    ? ['Any CPU', ...new Set(
        allItems
          .filter(item => item.country === selectedCountry.value)
          .map(item => item.cpu)
      )]
    : ['Any CPU', ...new Set(allItems.map(item => item.cpu))]

  // Фильтрация для стран
  availableCountries.value = selectedCPU.value !== 'Any CPU'
    ? [...new Set(
        allItems
          .filter(item => item.cpu === selectedCPU.value)
          .map(item => item.country)
      )]
    : [...new Set(allItems.map(item => item.country))]
}

watch(selectedCountry, (newCountry) => {
  if (newCountry && !availableCPUs.value.includes(selectedCPU.value)) {
    selectedCPU.value = 'Any CPU'
  }
})

watch(selectedCPU, (newCPU) => {
  if (newCPU !== 'Any CPU' && !availableCountries.value.includes(selectedCountry.value)) {
    selectedCountry.value = ''
  }
})

// Фильтрация данных для таблицы
const filteredDedicates = computed(() => {
  return dedicates.value.filter(item => {
    const cpuMatch = selectedCPU.value === 'Any CPU' || item.cpu === selectedCPU.value
    const countryMatch = !selectedCountry.value || item.country === selectedCountry.value
    return cpuMatch && countryMatch
  })
})

const resetFilters = () => {
  selectedCPU.value = 'Any CPU'
  selectedCountry.value = ''
}

// Инициализация при монтировании
initializeFilters()
</script>

<template>
  <section 
    class="section" 
    :class="viewType == 'section' ? 'section-dedicates' : 'section-page'"
  >
    <div class="container">
      <div class="dedicates">
        <p class="dedicates__text">
          <!-- Текст описания -->
        </p>

        <div class="dedicates__selects">
          <!-- CPU Filter -->
          <CustomSelect 
            v-model="selectedCPU"
            :options="availableCPUs"
            placeholder="Any CPU"
          />

          <!-- Country Filter -->
          <CustomSelect 
            v-model="selectedCountry"
            :options="availableCountries"
            placeholder="Country"
          />

           <button 
            v-if="selectedCPU !== 'Any CPU' || selectedCountry"
            class="button button-reset"
            @click="resetFilters"
          >
            Reset Filters
          </button>

        </div>

        <!-- Dynamic Table -->
        <table class="dedicates-table">
          <thead>
            <tr>
              <th>CPU</th>
              <th>Server type</th>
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
            
            <!-- Сообщение, если нет результатов -->
            <tr v-if="filteredDedicates.length === 0">
              <td colspan="7" class="text-center">
                No servers found with selected filters
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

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