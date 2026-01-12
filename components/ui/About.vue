<script setup>
  import { ref, onMounted, onUnmounted } from 'vue'

  const aboutSection = ref(null)
  let observer

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-in')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const elementsToAnimate = aboutSection.value?.querySelectorAll(
      '.heading-main, .heading-sub, .image-container, .text-container'
    )

    elementsToAnimate?.forEach((el) => observer.observe(el))
  })

  onUnmounted(() => {
    observer?.disconnect()
  })
</script>
<template>
  <section
    class="text-white about-section relative"
    ref="aboutSection"
    id="about"
  >
    <!-- Finom aranyos “glow/gradient” háttér, Services hangulat -->
    <div class="absolute inset-0 gradient-bg mix-blend-multiply"></div>

    <!-- Hero Heading -->
    <div
      class="container mx-auto px-4 py-12 text-center about-heading relative"
    >
      <h4
        class="text-[20px] lg:text-[32px] heading-title uppercase font-bold heading-main opacity-0"
      >
        Auto Javító – 1949 óta megbízható autószerviz
      </h4>

      <p
        class="mt-3 text-[16px] lg:text-[16px] font-unbounded uppercase font-normal heading-sub opacity-0"
      >
        Gyors ügyintézés, tapasztalt szerelők, teljes körű szolgáltatások –<br />
        műszaki vizsgától a turbó javításig.
      </p>
    </div>

    <!-- About Body: Full Width -->
    <div
      class="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] about-body"
    >
      <div class="grid grid-cols-1 md:grid-cols-2">
        <!-- Image -->
        <div class="w-full image-container opacity-0">
          <NuxtImg
            src="/img/hero/hero-bg6.svg"
            alt="Auto Javító - Autójavítás és szerviz Budapest"
            class="w-full h-full object-cover shadow-md about-image"
          />
          <div class="image-overlay"></div>
        </div>

        <!-- Text side (Services-színek + arany overlay) -->
        <div class="w-full relative text-container opacity-0">
          <!-- arany overlay (Services palette) -->
          <div class="absolute inset-0 overlay-bg"></div>

          <div
            class="relative p-6 lg:p-10 xl:p-20 flex flex-col justify-center max-w-4xl mx-auto"
          >
            <h5
              class="text-[21px] lg:text-[32px] uppercase font-bold heading-title"
              style="color: #c09937"
            >
              Teljes körű szerviz, érthető kommunikáció
            </h5>

            <p
              class="mt-4 leading-relaxed text-white text-[16px] lg:text-[16px] font-medium"
            >
              Nálunk a cél egyszerű: az autód legyen biztonságos, megbízható és
              gyorsan használható. Legyen szó
              <span class="gold">műszaki vizsgáról</span>,
              <span class="gold">eredetiségvizsgálatról</span> vagy általános
              szerelő munkákról, nálunk egy helyen kapsz megoldást.
            </p>

            <p class="mt-4 leading-relaxed text-white">
              Szolgáltatásaink között megtalálod a
              <span class="gold">turbó javítást</span>,
              <span class="gold">HHO motortisztítást</span>,
              <span class="gold">autóklíma javítást</span> és
              <span class="gold">ózonos klímatisztítást</span> is – hogy ne csak
              menjen az autó, hanem jól is működjön.
            </p>

            <p class="mt-4 leading-relaxed text-white">
              Karosszéria sérülésnél és biztosítási ügyeknél is segítünk:
              <span class="gold">karosszéria javítás</span>,
              <span class="gold">autófényezés</span>, valamint
              <span class="gold">biztosítási kárügyintézés</span> (casco és
              kötelező).
            </p>

            <p class="mt-4 leading-relaxed text-white">
              Ha pedig azonnali megoldás kell:
              <span class="gold">autóvillamosság</span> és
              <span class="gold">autómentés</span> is elérhető, hogy ne maradj
              egyedül a problémával.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
  @import url('https://fonts.googleapis.com/css2?family=Jaro:opsz@6..72&display=swap');
  .about-section {
    background: #000;
    position: relative;
    overflow: hidden;
  }

  .heading-title {
    font-family: 'Jaro', sans-serif;
    font-weight: 400;
  }

  /* Services-hangulatú finom háttér */
  .gradient-bg {
    background: radial-gradient(
        1200px 600px at 20% 10%,
        rgba(192, 153, 55, 0.12),
        transparent 60%
      ),
      radial-gradient(
        900px 500px at 80% 40%,
        rgba(232, 200, 105, 0.08),
        transparent 55%
      ),
      linear-gradient(180deg, rgba(0, 0, 0, 0) 55.37%, #000 100%);
    animation: gradientShift 8s ease-in-out infinite;
  }

  @keyframes gradientShift {
    0%,
    100% {
      opacity: 0.9;
    }
    50% {
      opacity: 1;
    }
  }

  /* Headings animáció */
  .heading-main {
    transform: translateY(30px);
    transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    text-shadow: 0 0 30px rgba(192, 153, 55, 0.35);
  }

  .heading-main.animate-in {
    opacity: 1;
    transform: translateY(0);
  }

  .heading-sub {
    transform: translateY(40px);
    transition: all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s;
  }

  .heading-sub.animate-in {
    opacity: 1;
    transform: translateY(0);
  }

  /* Kép container animáció */
  .image-container {
    transform: translateX(-50px);
    transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s;
    position: relative;
    overflow: hidden;
  }

  .image-container.animate-in {
    opacity: 1;
    transform: translateX(0);
  }

  .about-image {
    transform: scale(1.08);
    transition: transform 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s;
    filter: grayscale(10%) brightness(0.9);
  }

  .image-container.animate-in .about-image {
    transform: scale(1);
    filter: grayscale(0%) brightness(1);
  }

  /* Arany “sweep” overlay (Services-érzet) */
  .image-overlay {
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      45deg,
      transparent,
      rgba(192, 153, 55, 0.32),
      transparent
    );
    transition: left 0.9s ease 0.6s;
    pointer-events: none;
  }

  .image-container.animate-in .image-overlay {
    left: 100%;
  }

  /* Text oldal animáció */
  .text-container {
    transform: translateX(50px);
    transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.35s;
    position: relative;
    overflow: hidden;
  }

  .text-container.animate-in {
    opacity: 1;
    transform: translateX(0);
  }

  /* Arany overlay a szöveg mögé */
  .overlay-bg {
    background: linear-gradient(
      135deg,
      rgba(192, 153, 55, 0.22),
      rgba(0, 0, 0, 0.6)
    );
    mix-blend-mode: multiply;
  }

  /* Finom kiemelés arannyal a kulcsszavakra */
  .gold {
    color: #e8c869;
    font-weight: 700;
  }

  /* További finomítások */
  p {
    line-height: 1.75;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  }

  @media (prefers-reduced-motion: reduce) {
    .gradient-bg {
      animation: none;
    }
    .heading-main,
    .heading-sub,
    .image-container,
    .text-container {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
</style>
