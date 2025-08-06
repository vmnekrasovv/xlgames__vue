<!-- components/CustomSelect.vue -->
<script setup>
import { ref, onMounted, onBeforeUnmount, computed, defineProps, defineEmits } from 'vue'

const props = defineProps({
  modelValue: String,
  options: Array,
  placeholder: String,
  active: Boolean // Добавляем проп для активного состояния
})

const emit = defineEmits(['update:modelValue'])

const isOpen = ref(false)
const selectElement = ref(null)

const toggle = () => {
  isOpen.value = !isOpen.value
  // Закрываем другие селекты при открытии текущего
  document.querySelectorAll('.select').forEach(el => {
    if (el !== selectElement.value) {
      el.classList.remove('open')
      el.querySelector('.arrow').classList.remove('arrow-top')
      el.querySelector('.arrow').classList.add('arrow-bottom')
    }
  })
}

const select = (option) => {
  emit('update:modelValue', option)
  isOpen.value = false
}

const closeOnClickOutside = (event) => {
  if (selectElement.value && !selectElement.value.contains(event.target)) {
    isOpen.value = false
  }
}

// Вычисляем отображаемое значение
const displayValue = computed(() => {
  return props.modelValue || props.placeholder
})

onMounted(() => {
  window.addEventListener('click', closeOnClickOutside)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', closeOnClickOutside)
})
</script>

<template>
  <div 
    ref="selectElement"
    class="select input"
    :class="{ open: isOpen, 'select--active': active  }"
  >
    <div class="select__backdrop" data-type="backdrop" v-if="isOpen"></div>
    <div class="select__input" data-type="input" @click="toggle">
      <span class="select__value" data-type="value">
        <!-- {{ modelValue || placeholder }} -->
        {{ displayValue }}
      </span>
      <i 
        data-type="arrow" 
        class="arrow"
        :class="isOpen ? 'arrow-top' : 'arrow-bottom'"
      ></i>
    </div>
    <div class="select__dropdown" v-if="isOpen">
      <ul class="select__list">
        <li 
          v-for="(option, index) in options" 
          :key="index"
          class="select__item" 
          data-type="item"
          :class="{ selected: option === modelValue }"
          @click="select(option)"
        >
          {{ option }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss">
  
  .select--active {
    border: 2px solid var(--color-orange);
  }

  .select {
  position: relative;
  z-index: 3;
  cursor: pointer;

  &.open {
    z-index: 4;
    
    .select__dropdown { display: block; }
    .select__backdrop { display: block; }
  }

  &__input {
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 24px;
    cursor: pointer;
    color: #ddd;
      text-shadow: 1px 1px #111;

      i { 
        font-style: normal;
        font-family: monospace;
        font-size: 24px;
        font-weight: bold;
        border-color: var(--color-orange);
        transition: .33s;
      
        &.arrow-top {
            transform: rotate(-45deg);
        }

        &.arrow-bottom {
        transform: rotate(135deg);
      }
    }
  }

  &__dropdown {
    width: calc(100% + 4px);
    display: none;
    position: absolute;
    border: 2px solid var(--color-orange);
    border-radius: 24px;
    top: 56px;
    left: -2px;
    right: 0;
    max-height: 200px;
    overflow-y: auto; 
    background: var(--color-dark);
    z-index: 7;
    scrollbar-width: none;
  }

  &__list {
    padding: 0;
    margin: 0;
    list-style: none;
  }

  &__item {
      padding: 14px 24px;
      color: #fff;
      text-shadow: 1px 1px #111;
      border-top: 2px solid transparent;
      border-bottom: 2px solid transparent;

      &.selected {
        color: var(--color-orange);
          
          border-color: var(--color-grey);
        
        &:hover {
          background-color: var(--color-grey);
          cursor: default;
        }
      }

      &:hover {
        background-color: var(--color-grey);
        cursor: pointer;
        transition: .2s background;
      }

      &:last-child {
        border-bottom: none;
      }
  }

  &__backdrop {
      position: fixed;
      display: none;
      z-index: -1;
      top: 0;
      right: 0;
      left: 0;
      bottom: 0;
      background: transparent;
  }


}
</style>