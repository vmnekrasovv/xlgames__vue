<script setup>

	import { ref, defineProps, defineEmits} from 'vue'

	// Состояние для активной вкладки (начальное значение 'all')
	const activeTab = ref('all')

	// Состояние для фокуса в поле поиска
	const isSearchFocused = ref(false)

	// Состояние для значения поиска
	const searchQuery = ref('')


	defineProps({
    	viewType: String
  	})

  	// События для коммуникации с родителем
	const emit = defineEmits(['tab-change', 'search'])

	// Обработчик переключения вкладок
	function setActiveTab(tab) {
	  activeTab.value = tab
	  emit('tab-change', tab)
	}

	// Обработчик поиска (с debounce при необходимости)
	function handleSearch(e) {
	  searchQuery.value = e.target.value
	  emit('search', searchQuery.value)
	}

</script>

<template>
	
	<div v-if="viewType == 'page'" class="section__tabs-search">
        
        <!-- Табы фильтрации -->
        <div class="section-tabs">
       	
       		<!-- Вкладка "All" -->
			<div 
				class="section-tabs__tab"
				:class="{ active: activeTab === 'all' }"
				@click="setActiveTab('all')"
			>
			All
			</div>
	      
	    	<!-- Вкладка "Popular" -->
			<div 
				class="section-tabs__tab"
				:class="{ active: activeTab === 'popular' }"
				@click="setActiveTab('popular')"
			>
			Popular
			</div>

        </div> <!-- section-tabs -->


	    <!-- Поле поиска -->
	    <label class="search-label">
	      <input 
	        class="search"
	        :class="{ active: isSearchFocused }"
	        placeholder="Search"
	        @focus="isSearchFocused = true"
	        @blur="isSearchFocused = false"
	        @input="handleSearch"
	      >
	    </label>
      
      </div> <!-- /section__tabs-search -->

</template>

<style scoped lang="scss">
	
.section__tabs-search {
    display: flex;
    gap: 12px;
    margin-bottom: 50px;
}

.section-tabs {
    
    display: flex;
    gap: 12px;

    &__tab {
      padding: 12px 22px 14px;
      border: 2px solid var(--color-grey-light);
      transition: .2s background;
      border-radius: 24px;
      color: var(--color-grey-light);
      cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;


      &:hover {
        border-color: var(--color-grey-light);
        background: var(--color-grey);
      }

      &.active {
        color: #fff;
        border-color: var(--color-orange);
      }
    }
}

.search-label {

  width: 124px;
  height: 48px;
  position: relative;

  &::before {

    position: absolute;
    top: calc(50% - 10px);
    left: 18px;
    display: block;
    z-index: 1;
    content: '';
    width: 20px;
    height: 20px;
    background-image: url('data:image/svg+xml, %3csvg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"%3e%3cpath d="M16 16L13 13" stroke="%23FFF" stroke-linecap="round" stroke-linejoin="round"/%3e%3ccircle cx="9" cy="9" r="5" stroke="%23FFF" stroke-linecap="round" stroke-linejoin="round"/%3e%3c/svg%3e');

  }
}

.search {

  width: 100%;
  height: 48px;
  display: flex;
  align-items: center;
  padding: 12px 20px 14px 44px;
  position: relative;
  border: 2px solid var(--color-grey-light);
  transition: .2s background;
  border-radius: 24px;
  color: #fff;
  cursor: pointer;
  background: var(--color-dark);
  font: var(--text-size-m);
  font-family: 'Inter';
  transition: .33s width;

  &::placeholder {
    color: var(--color-grey-light);
  }

  &:hover {
    border-color: var(--color-grey-light);
    background: var(--color-grey);
  }

  &:focus {
    border-color: var(--color-orange);
  }

  &.active {
    border-color: var(--color-orange);
    background: var(--color-grey);

    @media (min-width: 576px) {
      width: 220px;
    }
  }

}

</style>