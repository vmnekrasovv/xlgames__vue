<script setup>
  
  import { ref } from 'vue'

</script>

<template>
  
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
              <router-link to="/vps" class="footer-menu__link">VPS</router-link>
            </div>

            <div class="footer-menu__column">
              <router-link to="/web-hosting" class="footer-menu__link">Web Hosting</router-link>
              <router-link to="/vpn" class="footer-menu__link">VPN</router-link>
              <router-link to="/data-centers" class="footer-menu__link">Data center</router-link>
            </div>

            <div class="footer-menu__column">
              <router-link to="/news" class="footer-menu__link">News</router-link>
              <router-link to="/about-us" class="footer-menu__link">About</router-link>
              <router-link to="/contacts" class="footer-menu__link">Contacts</router-link>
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

</template>

<style lang="scss" scoped>
  
.footer {

  padding-top: 50px;
  border-top: 1px solid var(--color-grey);

  &__first-line {
    margin-bottom: 80px;
    display: flex;
    gap: 130px;

    @media (max-width: 768px) {
      gap: 100px;
    }

    @media (max-width: 650px) {
      gap: 40px;
    }

    @media (max-width: 576px) {
      flex-direction: column;
      gap: 50px;
      margin-bottom: 50px;
    }
  }

  &__column {

    &:first-child {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

  }

  &-menu {
    display: flex;
    gap: 190px;

    @media (max-width: 990px) {
      gap: 50px;
    }

    @media (max-width: 768px) {
      gap: 30px;
    }

    @media (max-width: 576px) {
      flex-direction: column;
      gap: 12px;
    }

    &__column {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    &__link {
      font: var(--text-size-m);
      text-decoration: none;
      color: #fff;

      &:hover {
        color: var(--color-orange);
      }
    }
  }  /*footer-menu*/

  &__second-line {
    display: flex;
    gap: 10px;
    padding-bottom: 30px;
    justify-content: center;
    color: var(--color-grey-light);
    font: var(--text-size-s);

    @media (max-width: 576px) {
      flex-direction: column;
    } 
  }
}

</style>