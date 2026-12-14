<template>
  <div class="w-full">
    <div class="relative rounded-2xl overflow-hidden shadow-sm h-64 sm:h-80 md:h-96 bg-gradient-to-r from-[#1e293b] via-[#312e81] to-[#be185d]">
      <div v-if="slides.length > 0" class="w-full h-full relative">
        <transition-group name="fade">
          <div
            v-for="(slide, index) in slides"
            v-show="currentSlide === index"
            :key="slide.id || index"
            class="absolute inset-0 w-full h-full flex items-center justify-between px-6 sm:px-10 md:px-12"
          >
            <!-- Left Content -->
            <div class="z-10 max-w-lg space-y-2.5 sm:space-y-3">
              <span class="inline-block bg-[#2E5AAB] text-white font-black text-[11px] uppercase tracking-wider px-3 py-1 rounded-sm">
                PRODUK TERBARU
              </span>
              <h2 class="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-tight uppercase text-white">
                {{ slide.title }}
              </h2>
              <p class="text-xs sm:text-sm bg-black/40 text-white font-normal px-3 py-2 rounded max-w-md hidden sm:block">
                Temukan koleksi terbaru dengan harga terbaik, garansi resmi, dan pengiriman ke seluruh Indonesia.
              </p>
              <div>
                <button
                  @click="navigateTo(slide.link_url || '/products')"
                  class="bg-[#2E5AAB] hover:bg-[#1e40af] text-white font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-sm inline-flex items-center gap-2 transition shadow-sm"
                >
                  <span>BELANJA SEKARANG</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Right Hero Image -->
            <div class="relative w-40 sm:w-64 md:w-80 aspect-square flex items-center justify-center">
              <img
                :src="slide.image_url?.startsWith('http') ? slide.image_url : `http://localhost:8080${slide.image_url}`"
                :alt="slide.title"
                class="w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </transition-group>

        <!-- Navigation Dots -->
        <div class="absolute bottom-4 left-6 sm:left-10 flex items-center gap-2 z-20">
          <button
            v-for="(_, index) in slides"
            :key="index"
            @click="currentSlide = index"
            :class="[
              'h-2 rounded-full transition-all duration-300',
              currentSlide === index ? 'w-7 bg-[#2E5AAB]' : 'w-2 bg-white/50 hover:bg-white'
            ]"
            :aria-label="`Slide ${index + 1}`"
          />
        </div>

        <!-- Prev / Next Arrows -->
        <button
          @click="prevSlide"
          class="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/60 text-white items-center justify-center z-20 transition"
          aria-label="Sebelumnya"
        >
          &#8249;
        </button>
        <button
          @click="nextSlide"
          class="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/60 text-white items-center justify-center z-20 transition"
          aria-label="Berikutnya"
        >
          &#8250;
        </button>
      </div>
    </div>
    <!-- Bar Info Keunggulan -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4 bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-rose-50 text-[#EC4899] flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
        </div>
        <div>
          <h4 class="text-xs font-extrabold text-gray-900 uppercase">Gratis Pengiriman</h4>
          <p class="text-[11px] text-gray-500">Untuk semua pesanan di atas Rp 50.000</p>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-rose-50 text-[#EC4899] flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
        </div>
        <div>
          <h4 class="text-xs font-extrabold text-gray-900 uppercase">Pengembalian 30 Hari</h4>
          <p class="text-[11px] text-gray-500">Jika barang memiliki kendala</p>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-rose-50 text-[#EC4899] flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
        </div>
        <div>
          <h4 class="text-xs font-extrabold text-gray-900 uppercase">Pembayaran Aman</h4>
          <p class="text-[11px] text-gray-500">100% Pembayaran terlindungi</p>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-rose-50 text-[#EC4899] flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
        </div>
        <div>
          <h4 class="text-xs font-extrabold text-gray-900 uppercase">Layanan Pelanggan 24/7</h4>
          <p class="text-[11px] text-gray-500">Layanan bantuan khusus</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface SlideItem {
  id: number
  title: string
  image_url: string
  link_url: string
  order_num: number
}

const props = defineProps<{
  slides: SlideItem[]
}>()

const currentSlide = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const nextSlide = () => {
  if (props.slides.length === 0) return
  currentSlide.value = (currentSlide.value + 1) % props.slides.length
}

const prevSlide = () => {
  if (props.slides.length === 0) return
  currentSlide.value = (currentSlide.value - 1 + props.slides.length) % props.slides.length
}

onMounted(() => {
  timer = setInterval(nextSlide, 5000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>