<script setup lang="ts">
  import { ref } from 'vue'

  const links = [
    { name: 'KEZDŐLAP', link: '/', prefetch: true },
    { name: 'RÓLUNK', link: '/' },
    { name: 'SZOLGÁLTATÁSOK', link: '/' },
    { name: 'BLOG', link: '/' },
    { name: 'IDŐPONTFOGLALÁS', link: '/', isButton: true },
  ]

  const activeSection = ref<string | null>('HOME')
  const isMenuOpen = ref(false)

  const handleLinkClick = (linkName: string) => {
    activeSection.value = linkName
    isMenuOpen.value = false
  }

  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
  }
</script>

<template>
  <header class="z-50 bg-white sticky top-0">
    <div class="menu container flex justify-between items-center">
      <!-- Logo / Brand -->
      <div class="text-xl font-bold font-unbounded text-gray-800 logo">
        <NuxtImg src="/img/logo.png" alt="Auto Javító - Autójavítás Budapest" />
      </div>

      <!-- Desktop navigáció -->
      <div class="hidden lg:flex items-center justify-center flex-1">
        <div class="flex items-center justify-between menu-nav-con">
          <template v-for="link in links" :key="link.name">
            <NuxtLink
              v-if="!link.isButton"
              :to="link.link"
              :prefetch="link.prefetch"
              @click="handleLinkClick(link.name)"
              :class="{
                'font-medium text-white': activeSection === link.name,
                'font-light text-white': activeSection !== link.name,
              }"
              class="hover:text-[#c09937] transition-colors duration-200 text-sm font-unbounded nav-link"
            >
              {{ link.name }}
            </NuxtLink>
            
            <!-- Speciális IDŐPONTFOGLALÁS gomb -->
            <NuxtLink
              v-else
              :to="link.link"
              @click="handleLinkClick(link.name)"
              class="booking-button text-sm font-unbounded"
            >
              <span class="booking-button-text">{{ link.name }}</span>
            </NuxtLink>
          </template>
        </div>
      </div>

      <!-- Hamburger Menu Button (Mobile) -->
      <button
        @click="toggleMenu"
        class="lg:hidden flex flex-col gap-1.5 p-2 focus:outline-none group"
        aria-label="Menu"
      >
        <span
          :class="[
            'w-6 h-0.5 bg-white transition-all duration-300 ease-out',
            isMenuOpen ? 'rotate-45 translate-y-2.5' : '',
          ]"
        ></span>
        <span
          :class="[
            'w-6 h-0.5 bg-white transition-all duration-300 ease-out',
            isMenuOpen ? 'opacity-0' : '',
          ]"
        ></span>
        <span
          :class="[
            'w-6 h-0.5 bg-white transition-all duration-300 ease-out',
            isMenuOpen ? '-rotate-45 -translate-y-2.5' : '',
          ]"
        ></span>
      </button>
    </div>

    <!-- Mobile navigáció -->
    <div
      :class="[
        'lg:hidden overflow-hidden transition-all duration-300 ease-out',
        isMenuOpen ? 'max-h-96' : 'max-h-0',
      ]"
    >
      <nav class="flex flex-col bg-black border-t border-gray-700">
        <template v-for="link in links" :key="link.name">
          <NuxtLink
            v-if="!link.isButton"
            :to="link.link"
            :prefetch="link.prefetch"
            @click="handleLinkClick(link.name)"
            :class="{
              'bg-gray-900 font-medium text-[#c09937]':
                activeSection === link.name,
              'font-light text-white': activeSection !== link.name,
            }"
            class="px-6 py-3 hover:bg-gray-900 hover:text-[#c09937] transition-colors duration-200 text-sm font-unbounded border-b border-gray-700 last:border-b-0"
          >
            {{ link.name }}
          </NuxtLink>
          
          <!-- Speciális IDŐPONTFOGLALÁS gomb mobil nézeten -->
          <NuxtLink
            v-else
            :to="link.link"
            @click="handleLinkClick(link.name)"
            class="booking-button-mobile px-6 py-3 border-b border-gray-700 last:border-b-0"
          >
            <span class="booking-button-text">{{ link.name }}</span>
          </NuxtLink>
        </template>
      </nav>
    </div>
  </header>
</template>

<style scoped>
  html {
    scroll-behavior: smooth;
  }

  header {
    background-color: rgba(0, 0, 0, 0.5);
  }

  .menu {
    padding: 0.7em 1.5em;
  }

  .menu-nav-con {
    gap: 3.5em;
  }

  .logo {
    margin-left: 2em;
  }

  .font-medium {
    font-weight: 500 !important;
  }

  .font-light {
    font-weight: 300 !important;
  }

  :deep(a) {
    font-weight: 300;
  }

  /* IDŐPONTFOGLALÁS gomb asztali nézeten */
  .booking-button {
    background-color: #c09937;
    display: inline-block;
    transform: skew(-20deg);
    padding: 0.75rem 1.5rem;
    color: white;
    transition: all 0.2s ease;
  }

  .booking-button::before {
    content: '';
    display: block;
    position: absolute;
  }

  :deep(.booking-button) {
    font-style: normal !important;
  }

  .booking-button-text {
    display: inline-block;
    transform: skew(20deg);
  }

  .booking-button:hover {
    opacity: 0.9;
  }

  /* IDŐPONTFOGLALÁS gomb mobil nézeten */
  .booking-button-mobile {
    background-color: #c09937;
    display: inline-block;
    transform: skew(-20deg);
    padding: 0.75rem 1.5rem;
    color: white;
    transition: all 0.2s ease;
  }

  .booking-button-mobile:hover {
    opacity: 0.9;
  }

  :deep(.booking-button-mobile) {
    font-style: normal !important;
  }

  /* Hamburger animation */
  button span {
    transform-origin: center;
  }

  /* Smooth mobile menu animation */
  nav {
    animation: slideDown 0.3s ease-out;
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media screen and (max-width: 767px) {
    .menu {
      padding: 1rem 1rem;
    }
  }
</style>