<script setup>

import { ref, onMounted, onUnmounted, watch } from 'vue'
import Burger from '@/components/ui/Burger.vue'

const isMenuOpen = ref(false)
const isOtherMenuOpen = ref(false)

const headerMenuWrapperRef = ref(null)
const otherMenuRef = ref(null)
const otherMenuWrapperRef = ref(null)
const headerTermPrivacyRef = ref(null)
const headerContainerRef = ref(null)

const windowWidth = ref(window.innerWidth)

const setWindowWidth = () => {
  windowWidth.value = window.innerWidth
}

const toggleMenu = (state) => {
  isMenuOpen.value = state
  document.body.classList.toggle('lock', state)
}

const toggleOtherMenu = () => {  
  isOtherMenuOpen.value = !isOtherMenuOpen.value
}

const handleResize = () => {

  if (windowWidth.value < 769) {
    isOtherMenuOpen.value = true
  } else {
    isMenuOpen.value = false
    isOtherMenuOpen.value = false
    document.body.classList.remove('lock')
  }
  
  moveOtherMenu()
  moveTermPrivacy()
}

const moveOtherMenu = () => {
if (!headerMenuWrapperRef.value || !otherMenuRef.value || !otherMenuWrapperRef.value) return
  
  if (windowWidth.value < 769) {
    headerMenuWrapperRef.value.appendChild(otherMenuRef.value)
  } else {
    otherMenuWrapperRef.value.appendChild(otherMenuRef.value)
  }
}

const moveTermPrivacy = () => {
if (!headerTermPrivacyRef.value || !headerMenuWrapperRef.value || !headerContainerRef.value) return
  
  if (windowWidth.value < 769) {
    headerMenuWrapperRef.value.appendChild(headerTermPrivacyRef.value)
  } else {
    headerContainerRef.value.appendChild(headerTermPrivacyRef.value)
  }
}

onMounted(() => {
  window.addEventListener('resize', setWindowWidth)
  window.addEventListener('load', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', setWindowWidth)
  window.removeEventListener('load', handleResize)
})

watch(windowWidth, (newWidth, oldWidth) => {
  if ((newWidth <= 768 && oldWidth > 768) || (newWidth > 768 && oldWidth <= 768)) {
    handleResize()
  }
})

</script>

<template>
  
  <header class="header" :class="{ 'active': isMenuOpen }">
    <div class="container" ref="headerContainerRef">
      <router-link to="/" class="logo"></router-link>

      <div class="header-menu-wrapper" :class="{ 'active': isMenuOpen }" ref="headerMenuWrapperRef">
        <nav class="header-menu">
          <router-link to="/servers" class="header-menu__link">Game servers</router-link>
          <router-link to="/dedicates" class="header-menu__link">Dedicates</router-link>
          <router-link to="/vps" class="header-menu__link">VPS</router-link>
          <router-link to="/web-hosting" class="header-menu__link">Web Hosting</router-link>
          <router-link to="/vpn" class="header-menu__link">VPN</router-link>
        </nav>
      </div>

      <div class="header-other" @click="toggleOtherMenu">
        <span>Other</span>
        <i class="arrow arrow-bottom"></i>

        <div class="other-menu-wrapper" ref="otherMenuWrapperRef">
          <nav class="other-menu" v-show="isOtherMenuOpen" ref="otherMenuRef">
            <router-link to="/data-centers" class="other-menu__link">Data center</router-link>
            <router-link to="/news" class="other-menu__link">News</router-link>
            <router-link to="/about-us" class="other-menu__link">About</router-link>
            <router-link to="/contacts" class="other-menu__link">Contacts</router-link>
          </nav>
        </div>
      </div>

      <div class="terms-privacy header-term-privacy" v-show="isMenuOpen" ref="headerTermPrivacyRef">
        <a href="#">Terms Of Service</a>
        <a href="#">Privacy Policy</a>
      </div>

      <Burger
        :is-active="isMenuOpen"
        @toggle="toggleMenu"
      />

    </div>
  </header>

</template>

<style lang="scss" scoped>

  .header {
  
    --header-height: 84px;

    height: var(--header-height);
    background: var(--color-grey);

    &.active {
      background: transparent;
      border-bottom: 1px solid var(--color-grey);
    }

    .container {
      height: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
    }

    &-menu {
      max-width: 600px;
      margin: auto;
      display: flex;
      justify-content: space-evenly;
      gap: 32px;
      flex: 1;
      transition: .2s gap;

      @media (max-width: 990px) {
        gap: 20px;
      }

      @media (max-width: 768px) {
        
        flex-direction: column;
        align-items: center;
        transition: .4s;
        gap: 10px;
        flex: 0;
        padding-top: 25px;
        margin: unset;
      }

      &-wrapper {

        transition: .2s left;


        @media (max-width: 768px) {

          position: absolute;
          top: var(--header-height);
          left: -200vw;
          width: 100vw;
          height: 100vh;
          display: flex;
          flex-direction: column;
          gap: 38px;
          background: var(--color-dark);
          z-index: 9;

          &.active {
            left: 0;
          }
        }

        @media (max-width: 375px) {
          justify-content: flex-start;
        }

        @media (min-width: 990px) {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          display: flex;
          align-items: center;
          z-index: 1;
        }
      }

      &__link {
        text-decoration: none;
        color: #fff;
        font: var(--text-size-m);
        transition: .2s color;

        &:hover {
          color: var(--color-orange);
        }

        @media (max-width: 768px) {
          width: 100%;
          padding: 7px 20px;
        }

        @media (max-width: 375px) {
          text-align: left;
        }
      }

    } /* header-menu */

    &-other {

      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      transition: .2s;
      z-index: 3;

      @media (max-width: 768px) {
        display: none;
      }

      span {
        color: #fff;
        display: inline-block;
        position: relative;
        transition: .2s;
      }

      .arrow {
        position: relative;
        top: -2px;
        right: -5px;
        border-color: var(--color-orange);
        transition: .2s;
      }

      &:hover {

        cursor: pointer;

        span {
          color: var(--color-orange);
        } 
      
        .arrow {
          border-color: #fff;
        }
      }

    }  /* header-other */

    .other-menu {
      // display: none;
      position: absolute;
      top: 30px;
      right: 0;
      width: 240px;
      height: 192px;
      border: 2px solid var(--color-orange);
      border-radius: 24px;
      background: var(--color-dark);
      overflow: hidden;
      z-index: 3;

      @media (max-width: 768px) {
        display: flex;
        flex: 0;
        flex-direction: column;
        gap: 10px;
        position: relative;
        top: unset;
        width: 100%;
        height: auto;
        border: none;
        border-radius: 0;
        background: transparent;
        overflow: unset;
      }

      &__link {
        width: 100%;
        height: 25%;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #fff;
        text-decoration: none;
        transition: .2s background;
        font: var(--text-size-m);

        &:hover {
          color: var(--color-orange);
          background: var(--color-grey);
        }

        @media (max-width: 768px) {
          height: auto;
          padding: 7px 20px;
          text-align: left;
          justify-content: flex-start;

          &:hover {
            background: transparent;
            color: var(--color-orange);
          }
        }
      }
    } /* other-menu*/
  }
</style>