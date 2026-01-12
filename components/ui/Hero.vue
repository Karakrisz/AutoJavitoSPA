<script setup></script>

<template>
  <section class="relative z-10 w-full h-[800px] overflow-hidden hero-content">
    <!-- Kép háttér -->
    <NuxtImg
      src="/img/hero/hero-bg4.svg"
      alt="Auto Javító - Autójavítás Budapest"
      class="absolute inset-0 object-cover w-full h-full pointer-events-none hero-image"
    />

    <!-- Overlay animációval -->
    <div class="absolute inset-0 overlay" style="background: #141414"></div>

    <!-- Fő tartalom -->
    <div
      class="container relative z-10 h-full flex items-center justify-center flex-col"
    >
      <div class="text-center text-white">
        <!-- Welcome szöveg -->
        <h3 class="text-lg mb-4 welcome-text opacity-0 welcome-h3">
          Üdvözöljük az
        </h3>

        <!-- Fő címsor -->
        <h1
          class="text-5xl font-bold mb-2 text-[32px] lg:text-[64px] main-title opacity-0 welcome-h1"
        >
          AUTO JAVÍTÓNÁL
        </h1>

        <!-- Alcímsor -->
        <h2
          class="text-3xl mb-8 text-[20px] lg:text-[32px] subtitle opacity-0 welcome-h2"
        >
          NEM KÍSÉRLETEZÜNK. JAVÍTUNK.
        </h2>
        <p>
          Tapasztalt szerelők, világos kommunikáció, <br />
          gyors megoldások felesleges körök nélkül.
        </p>
      </div>
    </div>

    <!-- Animált logó -->
    <NuxtImg
      src="img/logo.png"
      alt="Auto Javító logó"
      class="absolute mb-10 bottom-0 left-1/2 transform -translate-x-1/2 w-[100px] logo opacity-0"
    />
  </section>
</template>

<style scoped>
  @import url('https://fonts.googleapis.com/css2?family=Jaro:opsz@6..72&display=swap');
  .hero-content {
    margin-top: -7em;
  }
  /* Kép optimalizálás */
  .hero-image {
    transform: scale(1.02);
    will-change: transform;
    transform: translateZ(0);
    backface-visibility: hidden;
  }

  /* Smooth kép betöltés */
  .hero-image {
    opacity: 0;
    animation: fadeInImage 1s ease-out 0.2s forwards;
  }

  @keyframes fadeInImage {
    to {
      opacity: 1;
    }
  }

  /* Overlay fade-in */
  .overlay {
    opacity: 0;
    animation: fadeInOverlay 1s ease-out 0.5s forwards;
  }

  @keyframes fadeInOverlay {
    to {
      opacity: 0.4;
    }
  }

  .welcome-h1,
  .welcome-h2,
  .welcome-h3 {
    font-family: 'Jaro', sans-serif;
    font-weight: 400;
  }
  /* Szöveg animációk */
  .welcome-text {
    animation: slideInFromTop 1s ease-out 1s forwards;
  }

  .main-title {
    animation: slideInScale 1.2s ease-out 1.4s forwards;
    transform: translateY(30px) scale(0.9);
  }

  .subtitle {
    animation: slideInFromBottom 1s ease-out 1.8s forwards;
    transform: translateY(50px);
  }

  .logo {
    animation: bounceInLogo 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) 2.2s
      forwards;
    transform: translateX(-50%) translateY(50px) scale(0.5);
  }

  /* Animáció definíciók */
  @keyframes slideInFromTop {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0px);
    }
  }

  @keyframes slideInScale {
    from {
      opacity: 0;
      transform: translateY(30px) scale(0.9);
    }
    to {
      opacity: 1;
      transform: translateY(0px) scale(1);
    }
  }

  @keyframes slideInFromBottom {
    from {
      opacity: 0;
      transform: translateY(50px);
    }
    to {
      opacity: 1;
      transform: translateY(0px);
    }
  }

  @keyframes bounceInLogo {
    from {
      opacity: 0;
      transform: translateX(-50%) translateY(50px) scale(0.5);
    }
    to {
      opacity: 1;
      transform: translateX(-50%) translateY(0px) scale(1);
    }
  }

  /* Mobil optimalizálások */
  @media (max-width: 768px) {
    .hero-image {
      transform: scale(1.05);
    }

    .main-title {
      animation-delay: 1.2s;
    }

    .subtitle {
      animation-delay: 1.6s;
    }

    .logo {
      animation-delay: 2s;
    }
  }

  /* Reduced motion támogatás */
  @media (prefers-reduced-motion: reduce) {
    .hero-image,
    .welcome-text,
    .main-title,
    .subtitle,
    .logo {
      animation: none !important;
      opacity: 1;
      transform: none;
    }

    .overlay {
      opacity: 0.4;
    }

    .logo {
      transform: translateX(-50%);
    }

    .hero-image {
      transform: scale(1.02);
    }
  }

  /* Dark mode */
  @media (prefers-color-scheme: dark) {
    .overlay {
      background: #0a0a0a;
    }
  }

  /* További finomhangolások */
  .main-title {
    letter-spacing: 2px;
    text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.8);
  }

  .subtitle {
    letter-spacing: 1px;
    text-shadow: 1px 1px 6px rgba(0, 0, 0, 0.8);
  }

  .welcome-text {
    text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.7);
  }

  .logo {
    filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.6));
    transition: filter 0.3s ease;
  }

  .logo:hover {
    filter: drop-shadow(0 6px 16px rgba(255, 255, 255, 0.3));
  }

  /* Performance hints */
  .hero-image {
    transform: translateZ(0);
    backface-visibility: hidden;
  }
</style>
