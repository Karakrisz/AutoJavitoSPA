<script setup>
  const MAP_EMBED_SRC =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2693.659129852146!2d19.088576276557486!3d47.53549897118343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4741dbbcd6ed9dcb%3A0x7ce99223f051c6e0!2zTcWxc3pha2kgdml6c2fDoXp0YXTDoXMgfCA0IFTDtmxneWVzaSBBdXTDs2phdsOtdMOzIEtmdC4!5e0!3m2!1shu!2shu!4v1768234463652!5m2!1shu!2shu'
</script>

<template>
  <section class="relative w-full min-h-[60vh] lg:min-h-[75vh] overflow-hidden">
    <!-- Háttér (ugyanaz a vibe, mint a mostani) -->
    <div class="absolute inset-0 map-background" />
    <div class="absolute inset-0 bg-black/60" />

    <!-- Kártya -->
    <div class="relative z-10 container mx-auto w-full px-4 py-10 lg:py-16">
      <div
        class="border border-gray-800/80 bg-black/70 backdrop-blur-md shadow-2xl overflow-hidden"
      >

        <!-- Iframe: reszponzív, szép keret, fix arány -->
        <div class="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-gray-900">
          <iframe
            :src="MAP_EMBED_SRC"
            class="absolute inset-0 w-full h-full"
            style="border: 0"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
  .map-background {
    background: #000;
  }
</style>
