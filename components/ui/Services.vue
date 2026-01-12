<script setup>
  const services = [
    {
      name: 'Műszaki Vizsga',
      role: '30-40 perc alatt',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'Eredetiségvizsgálat',
      role: 'Akár 30 perc alatt',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'Szerelő Munkák',
      role: 'Autójavítás, szerviz',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'Turbó Javítás',
      role: 'Felújítás és csere',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'HHO Tisztítás',
      role: 'Motortisztítás',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'Karosszéria Javítás',
      role: 'Karambolos autók',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'Biztosítási Kárügyintézés',
      role: 'Casco és kötelező',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'Autóklíma Javítás',
      role: 'Klímatöltés',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'Klíma Tisztítás',
      role: 'Ózonos fertőtlenítés',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'Autómentés',
      role: '24/7, hétvégén is',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'Autófényezés',
      role: 'Már 30.000 Ft/elem',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
    {
      name: 'Autóvillamosság',
      role: 'Aznap elvihető',
      slug: '/',
      image: '/img/hero/hero-bg5.svg',
    },
  ]

  import { ref, onMounted, onUnmounted, computed } from 'vue'

  const servicesSection = ref(null)
  const isMobile = ref(false)

  const checkMobile = () => {
    isMobile.value = window.innerWidth < 768
  }

  onMounted(() => {
    checkMobile()
    window.addEventListener('resize', checkMobile)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    const elementsToAnimate = servicesSection.value?.querySelectorAll(
      '.services-heading, .services-description, .service-card, .cta-section-heading, .cta-section-description, .cta-button'
    )

    elementsToAnimate?.forEach((el, index) => {
      if (el.classList.contains('service-card') && !isMobile.value) {
        el.style.setProperty('--service-delay', `${(index % 6) * 0.15}s`)
      }
      observer.observe(el)
    })

    onUnmounted(() => {
      observer.disconnect()
      window.removeEventListener('resize', checkMobile)
    })
  })
</script>

<template>
  <section
    class="relative text-white pt-16 services-section"
    ref="servicesSection"
    id="SERVICES"
  >
    <!-- Gradient Background -->
    <div
      class="absolute inset-0 mix-blend-multiply gradient-bg"
      style="
        background: linear-gradient(180deg, rgba(0, 0, 0, 0) 55.37%, #000 100%);
      "
    ></div>

    <div class="relative container mx-auto pt-4 px-4">
      <!-- Heading (left aligned) -->
      <div class="mb-12 text-left max-w-3xl">
        <h2
          class="uppercase text-[#C09937] font-bold text-[20px] lg:text-[40px] services-heading opacity-0"
        >
          <span style="display: inline-block; transform: skew(20deg)"
            >Szolgáltatások</span
          >
        </h2>
        <p
          class="mt-4 text-lg leading-relaxed text-[16px] services-description opacity-0"
        >
          Szervizünk teljes körű autójavítási és szerviz szolgáltatásokat nyújt
          Budapest 13-14. kerületében. 1949 óta, megbízhatóságot, szakértelmet
          és gyorsaságot garantálunk!
        </p>
      </div>

      <!-- Desktop Grid -->
      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1"
      >
        <NuxtLink
          v-for="(service, i) in services"
          :key="i"
          :to="`${service.slug}`"
          class="relative overflow-hidden service-card opacity-0 block group cursor-pointer"
          :style="{ backgroundImage: `url('${service.image}')` }"
        >
          <!-- Color overlay animáció -->
          <div
            class="absolute inset-0 opacity-100 mix-blend-multiply color-overlay"
            style="background-color: #c09937"
          ></div>
          <!-- Hover overlay -->
          <div class="image-hover-overlay"></div>

          <!-- Text block -->
          <div
            class="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent text-overlay min-h-[200px] flex flex-col justify-end"
          >
            <h3
              class="text-[20px] font-unbounded font-medium uppercase service-name group-hover:text-[#E8C869] transition-colors duration-300"
            >
              {{ service.name }}
            </h3>
            <p
              class="text-[14px] uppercase mt-1 service-role group-hover:text-[#D4B556] transition-colors duration-300"
            >
              {{ service.role }}
            </p>
          </div>

          <!-- Click indicator -->
          <div
            class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
            style="
              background: linear-gradient(
                to bottom right,
                rgba(192, 153, 55, 0.1),
                rgba(192, 153, 55, 0.1)
              );
            "
          >
            <div
              class="bg-black/70 px-4 py-2 rounded-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
              style="transform: skew(-20deg)"
            >
              <span
                class="text-white text-sm font-medium"
                style="display: inline-block; transform: skew(20deg)"
              >
                Tudj meg többet
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>

    <!-- CTA Container -->
    <div class="relative cta-section mt-10 pb-5">
      <div class="container mx-auto px-4 py-12">
        <div class="text-center">
          <h3
            class="text-[20px] lg:text-[28px] font-unbounded uppercase font-bold cta-section-heading opacity-0"
          >
            Kérd ingyenes tanácsunkat még ma!
          </h3>
          <p
            class="mt-4 text-[16px] font-unbounded font-normal uppercase cta-section-description opacity-0"
          >
            Szervizünk nyitva: Hétfő - Péntek 8:00 - 18:00 | Szombat 9:00 -
            13:00
          </p>
          <div class="mt-6 flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="tel:+36703633217"
              class="text-[16px] text-black uppercase font-bold py-4 px-20 shadow-lg cta-button opacity-0 rounded-lg text-center no-underline hover:bg-[#D4B556]"
              style="
                background-color: #c09937;
                transform: skew(-20deg);
                display: inline-block;
              "
            >
              <span style="display: inline-block; transform: skew(20deg)"
                >Hívjon Fel</span
              >
            </a>
            <a
              href="mailto:4tolgyesi@autojavito.net?subject=Szerviz%20Megrendeles"
              class="text-[16px] text-black uppercase font-bold py-4 px-20 shadow-lg cta-button opacity-0 rounded-lg text-center no-underline hover:bg-[#D4B556]"
              style="
                background-color: #c09937;
                transform: skew(-20deg);
                display: inline-block;
              "
            >
              <span style="display: inline-block; transform: skew(20deg)"
                >Email</span
              >
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
  @import url('https://fonts.googleapis.com/css2?family=Jaro:opsz@6..72&display=swap');
  .services-section {
    position: relative;
    background-color: #000;
  }

  /* === DESKTOP GRID STYLES === */
  .service-card {
    transform: translateY(80px) scale(0.8);
    transition: all 0.9s cubic-bezier(0.34, 1.56, 0.64, 1)
      calc(0.5s + var(--service-delay, 0s));
    cursor: pointer;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    min-height: 200px;
  }

  .service-card::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, #c09937, #e8c869);
    opacity: 0.6;
  }

  .service-card.animate-in {
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  /* === ORIGINAL STYLES === */
  .gradient-bg {
    animation: gradientShift 8s ease-in-out infinite;
  }

  @keyframes gradientShift {
    0%,
    100% {
      background: linear-gradient(180deg, rgba(0, 0, 0, 0) 55.37%, #000 100%);
    }

    50% {
      background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0) 45%,
        rgba(192, 153, 55, 0.1) 70%,
        #000 100%
      );
    }
  }

  /* Heading animációk */
  .services-heading {
    transform: translateX(-60px) rotateY(-15deg) skew(-20deg);
    transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    text-shadow: 0 0 30px rgba(192, 153, 55, 0.5);
  }

  .services-heading.animate-in {
    opacity: 1;
    transform: translateX(0) rotateY(0deg) skew(-20deg);
    text-shadow: 0 0 40px rgba(192, 153, 55, 0.7);
    color: #fff;
    font-family: 'Jaro', sans-serif;
    font-weight: 400;
  }

  .services-description {
    transform: translateX(-40px);
    transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s;
  }

  .services-description.animate-in {
    opacity: 1;
    transform: translateX(0);
  }

  .color-overlay {
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.9));
    transition: all 0.6s ease;
  }

  .service-card.animate-in .color-overlay {
    transform: scaleY(1);
  }

  /* Hover overlay effekt */
  .image-hover-overlay {
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      45deg,
      transparent,
      rgba(192, 153, 55, 0.3),
      transparent
    );
    transition: left 0.8s ease;
    pointer-events: none;
  }

  .service-card:hover .image-hover-overlay {
    left: 100%;
  }

  /* Desktop hover effects */
  @media (min-width: 769px) {
    .service-card:hover {
      transform: translateY(-15px) scale(1.05);
      transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }

    .service-card:hover .color-overlay {
      opacity: 0.7;
      background: linear-gradient(45deg, #a07a2e, #d4b556);
      mix-blend-mode: overlay;
    }
  }

  /* Text overlay */
  .text-overlay {
    position: relative;
    z-index: 10;
  }

  /* Link hover effektek */
  .group:hover .service-name {
    color: #e8c869 !important;
    text-shadow: 0 0 15px rgba(192, 153, 55, 0.6);
    transform: translateY(-2px);
  }

  .group:hover .service-role {
    color: #d4b556 !important;
    transform: translateY(-1px);
  }

  /* Szöveg animációk */
  .service-name {
    transition: all 0.3s ease;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
    font-family: 'Jaro', sans-serif;
    font-weight: 400;
  }

  .service-role {
    transition: all 0.3s ease;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
  }

  /* CTA szekció animációk */
  .cta-section-heading {
    transform: translateY(40px);
    transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s;
  }

  .cta-section-heading.animate-in {
    opacity: 1;
    transform: translateY(0);
    font-family: 'Jaro', sans-serif;
    font-weight: 400;
  }

  .cta-section-description {
    transform: translateY(30px);
    transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s;
  }

  .cta-section-description.animate-in {
    opacity: 1;
    transform: translateY(0);
  }

  .cta-button {
    transform: translateY(30px) scale(0.9);
    transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s;
    position: relative;
    overflow: hidden;
  }

  .cta-button.animate-in {
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  /* CTA button hover effektek */
  .cta-button:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 15px 35px rgba(192, 153, 55, 0.4);
    background: linear-gradient(45deg, #d4b556, #e8c869);
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }

  .cta-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    transition: left 0.6s ease;
  }

  .cta-button:hover::before {
    left: 100%;
  }

  /* Card alapértelmezett stílusok */
  .service-card {
    text-decoration: none;
    color: inherit;
  }

  .service-card:focus {
    outline: 2px solid #c09937;
    outline-offset: 2px;
  }

  /* Accessibility - prefers-reduced-motion */
  @media (prefers-reduced-motion: reduce) {
    .gradient-bg {
      animation: none;
    }

    .services-heading,
    .services-description,
    .service-card,
    .cta-section-heading,
    .cta-section-description,
    .cta-button {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }

  /* Mobile optimalizációk */
  @media (max-width: 640px) {
    .services-heading {
      transform: translateY(40px);
    }

    .services-heading.animate-in {
      transform: translateY(0);
    }
  }
</style>
