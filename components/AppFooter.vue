<template>
  <footer class="text-white py-12" id="CONTACT">
    <div
      class="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-12 footer-container"
    >
      <!-- Left Column: Logo & Info -->
      <div class="flex-1">
        <!-- Logo / Title -->
        <NuxtImg src="img/logo.png" alt="Auto Javító logó" />
        <p class="text-sm mt-4 leading-relaxed">
          1949 óta szolgáljuk Budapest 13-14. kerületét megbízható autójavítási
          és szerviz szolgáltatásokkal.
        </p>

        <!-- Social Icons -->
        <div class="flex space-x-6 mt-6">
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener"
            aria-label="Facebook"
            class="hover:opacity-75 transition-opacity"
          >
            <NuxtImg src="/img/facebook.png" alt="Facebook" class="w-8 h-8" />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
            class="hover:opacity-75 transition-opacity"
          >
            <NuxtImg src="/img/insta.png" alt="Instagram" class="w-8 h-8" />
          </a>
        </div>

        <!-- Opening Hours -->
        <div class="mt-8 text-sm">
          <p class="font-semibold text-[#C09937] mb-2">Nyitva tartás:</p>
          <p>Hétfő - Péntek: 8:00 - 18:00</p>
          <p>Szombat: 9:00 - 13:00</p>
        </div>
      </div>

      <!-- Right Column: Contact Info -->
      <div class="flex-1">
        <!-- Contact Details -->
        <div>
          <h3
            class="font-semibold  mb-4 uppercase footer-head text-[21px] lg:text-[32px]"
          >
            Kapcsolat
          </h3>

          <div class="space-y-4">
            <!-- Address -->
            <div>
              <p class="font-semibold text-sm">Cím:</p>
              <address class="not-italic text-sm leading-relaxed">
                1141 Budapest, XIV. kerület Magyarország
              </address>
            </div>

            <!-- Phone -->
            <div>
              <p class="font-semibold text-sm">Telefon:</p>
              <p class="text-sm">
                <a
                  href="tel:+36703633217"
                  class="text-[#C09937] hover:text-[#E8C869] transition-colors"
                >
                  +36 70 363 3217
                </a>
              </p>
            </div>

            <!-- Email -->
            <div>
              <p class="font-semibold text-sm">Email:</p>
              <p class="text-sm">
                <a
                  href="mailto:4tolgyesi@autojavito.net"
                  class="text-[#C09937] hover:text-[#E8C869] transition-colors"
                >
                  4tolgyesi@autojavito.net
                </a>
              </p>
            </div>
          </div>
        </div>

        <!-- Copyright -->
        <div class="mt-8 text-xs opacity-70">
          <p>
            © 2024 4. Tolgyesi Autó Szerviz.<br />
            Minden jog fenntartva.
          </p>
        </div>
      </div>
    </div>

    <!-- Bottom Divider -->
    <div
      class="container mx-auto px-4 mt-12 pt-8 border-t border-[#C09937] border-opacity-30"
    >
      <div
        class="flex flex-col sm:flex-row justify-between items-center text-xs opacity-60"
      >
        <p>Tervezés és fejlesztés</p>
        <a
          href="https://digitalseedstudio.com"
          target="_blank"
          rel="noopener"
          class="opacity-75 hover:opacity-100 transition-opacity mt-4 sm:mt-0"
        >
          <span class="text-[#C09937]">Digital Seed Studio</span>
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
  @import url('https://fonts.googleapis.com/css2?family=Jaro:opsz@6..72&display=swap');
  footer {
    background: #000;
    border-top: 1px solid rgba(192, 153, 55, 0.2);
    border: 0;
  }
  .footer-head {
    font-family: 'Jaro', sans-serif;
    font-weight: 400;
  }
</style>
