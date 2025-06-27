<template>
  <div class="page">
    <!-- Header -->
    <header class="header">
      <div class="container">
        <router-link to="/" class="logo"></router-link>

        <div class="header-menu-wrapper">
          <nav class="header-menu">
            <router-link to="/servers" class="header-menu__link">Game servers</router-link>
            <router-link to="/dedicates" class="header-menu__link">Dedicates</router-link>
            <a href="#VDS" class="header-menu__link">VPS</a>
            <router-link to="/web-hosting" class="header-menu__link">Web Hosting</router-link>
            <router-link to="/vpn" class="header-menu__link">VPN</router-link>
          </nav>
        </div>

        <div class="header-other" @click="toggleOtherMenu">
          <span>Other</span>
          <i class="arrow arrow-bottom"></i>

          <div class="other-menu-wrapper" v-show="isOtherMenuOpen">
            <nav class="other-menu">
              <router-link to="/data-center" class="other-menu__link">Data center</router-link>
              <router-link to="/news-list" class="other-menu__link">News</router-link>
              <router-link to="/about" class="other-menu__link">About</router-link>
              <router-link to="/contact" class="other-menu__link">Contact</router-link>
            </nav>
          </div>
        </div>

        <div class="burger" @click="toggleMobileMenu">
          <span class="burger__element"></span>
        </div>
      </div>
    </header>

    <!-- Game Servers Section -->
    <section class="section section-servers">
      <div class="container">
        <div class="section-top">
          <div class="section-title">Game servers</div>
          <router-link to="/servers" class="section-link">
            <span>See all</span>
            <i class="arrow arrow-right"></i>
          </router-link>
        </div>
        
        <div class="servers x-scroll">
          <ServerItem 
            v-for="(server, index) in servers" 
            :key="index"
            :server="server"
          />
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="section section-services">
      <div class="container">
        <div class="services">
          <ServiceItem
            v-for="(service, index) in services"
            :key="index"
            :service="service"
          />
        </div>
      </div>
    </section>

    <!-- Data Center Section -->
    <section class="section section-data-center">
      <div class="container">
        <div class="section-left">
          <div class="section-title">Data center</div>
          <p class="text-size-l">
            A web hosting service is a type of Internet hosting service that hosts websites for clients, i.e. it offers the facilities required for them to create and maintain a site and makes it accessible on the World Wide Web. Companies providing web hosting services are sometimes called web hosts.
          </p>
          <router-link to="/data-center" class="button">Learn more</router-link>
        </div>

        <div class="section-right">
          <div class="data-center">
            <div 
              class="data-center__item" 
              v-for="(center, index) in dataCenters" 
              :key="index"
            >
              <div class="data-center__title">{{ center.name }}</div>
              <div class="data-center__location">{{ center.location }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- News Section -->
    <section class="section section-news">
      <div class="container">
        <div class="section-top">
          <div class="section-title">News</div>
          <router-link to="/news-list" class="section-link">
            <span>See all</span>
            <i class="arrow arrow-right"></i>
          </router-link>
        </div>
        
        <div class="news x-scroll">
          <NewsItem 
            v-for="(item, index) in news" 
            :key="index"
            :news="item"
          />
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer__first-line">
          <div class="footer__column">
            <router-link to="/" class="logo"></router-link>
            <div class="socials">
              <a href="#" class="socials__item whatsapp"></a>
              <a href="#" class="socials__item discord"></a>
              <a href="#" class="socials__item telegram"></a>
            </div>
          </div>

          <div class="footer__column">
            <nav class="footer-menu">
              <div class="footer-menu__column">
                <router-link to="/servers" class="footer-menu__link">Game servers</router-link>
                <router-link to="/dedicates" class="footer-menu__link">Dedicates</router-link>
                <a href="#" class="footer-menu__link">VPS</a>
              </div>

              <div class="footer-menu__column">
                <router-link to="/web-hosting" class="footer-menu__link">Web Hosting</router-link>
                <router-link to="/vpn" class="footer-menu__link">VPN</router-link>
                <router-link to="/data-center" class="footer-menu__link">Data center</router-link>
              </div>

              <div class="footer-menu__column">
                <router-link to="/news-list" class="footer-menu__link">News</router-link>
                <router-link to="/about" class="footer-menu__link">About</router-link>
                <router-link to="/contact" class="footer-menu__link">Contact</router-link>
              </div>
            </nav>
          </div>
        </div>

        <div class="footer__second-line">
          <span>© 2024 XLGAMES.PRO</span>
          <div class="terms-privacy">
            <a href="#">Terms Of Service</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ServerItem from './components/ServerItem.vue'
import ServiceItem from './components/ServiceItem.vue'
import NewsItem from './components/NewsItem.vue'

// Состояние меню
const isOtherMenuOpen = ref(false)
const toggleOtherMenu = () => {
  isOtherMenuOpen.value = !isOtherMenuOpen.value
}

// Мобильное меню
const isMobileMenuOpen = ref(false)
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

// Данные для серверов
const servers = ref([
  { 
    image: 'images/dest/games/1.jpg', 
    title: 'Game name', 
    price: 'Starting at $15' 
  },
  { 
    image: 'images/dest/games/2.jpg', 
    title: 'Game name', 
    price: 'Starting at $15' 
  },
  { 
    image: 'images/dest/games/3.jpg', 
    title: 'Minecraft', 
    price: 'Starting at $177' 
  },
  { 
    image: 'images/dest/games/4.jpg', 
    title: 'Game name', 
    price: 'Starting at $15' 
  }
])

// Данные для услуг
const services = ref([
  {
    title: 'Dedicates servers',
    text: 'A dedicated hosting service, dedicated server, or managed hosting service is a type of Internet hosting in which the client leases an entire server not shared with anyone else.',
    link: '/dedicates'
  },
  {
    title: 'VPS servers',
    text: 'A dedicated hosting service, dedicated server, or managed hosting service is a type of Internet hosting in which the client leases an entire server not shared with anyone else.',
    link: '#vps'
  },
  {
    title: 'Web Hosting',
    text: 'A dedicated hosting service, dedicated server, or managed hosting service is a type of Internet hosting in which the client leases an entire server not shared with anyone else.',
    link: '/web-hosting'
  },
  {
    title: 'VPN',
    text: 'A dedicated hosting service, dedicated server, or managed hosting service is a type of Internet hosting in which the client leases an entire server not shared with anyone else. This is more flexible than shared hosting, as organizations have full control over the server(s), including choice of operating system, hardware, etc.',
    link: '/vpn'
  }
])

// Данные для дата-центров
const dataCenters = ref([
  { name: 'Data center name', location: 'Location' },
  { name: 'Data center name', location: 'Location' },
  { name: 'Data center name', location: 'Location' }
])

// Данные для новостей
const news = ref([
  { 
    image: 'images/dest/news/1.jpg', 
    title: 'News name', 
    date: '12.01.2025' 
  },
  { 
    image: 'images/dest/news/2.jpg', 
    title: 'News name', 
    date: '12.01.2025' 
  },
  { 
    image: 'images/dest/news/3.jpg', 
    title: 'News name', 
    date: '12.01.2025' 
  }
])
</script>

<style scoped>
/* Основные стили компонента */
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}

.section {
  padding: 60px 0;
}

.section-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.section-title {
  font-size: 2rem;
  font-weight: bold;
}

.x-scroll {
  display: flex;
  overflow-x: auto;
  gap: 20px;
  padding-bottom: 20px;
}

/* Дополнительные стили остальных элементов */
.header-other {
  position: relative;
  cursor: pointer;
}

.other-menu-wrapper {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  border-radius: 4px;
  z-index: 10;
}

.burger {
  display: none;
  cursor: pointer;
}

@media (max-width: 768px) {
  .burger {
    display: block;
  }
  
  .header-menu-wrapper,
  .header-other {
    display: none;
  }
}

.footer {
  margin-top: auto;
  background: #f5f5f5;
  padding: 40px 0 20px;
}

.footer__first-line {
  display: flex;
  justify-content: space-between;
  margin-bottom: 40px;
}

.footer__second-line {
  display: flex;
  justify-content: space-between;
  padding-top: 20px;
  border-top: 1px solid #ddd;
}
</style>