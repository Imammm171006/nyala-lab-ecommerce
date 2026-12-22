<template>
  <div class="min-h-screen bg-[#f4f5f8] flex flex-col justify-between">
    <TheHeader />

    <main class="flex-1 pb-16 space-y-8">
      <!-- 1. Bento Hero: Banner Utama + 2 Promo Samping -->
      <section class="w-full px-4 sm:px-6 lg:px-10 pt-4">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div class="lg:col-span-8">
            <SlideCarousel :slides="slides" />
          </div>
         <div class="lg:col-span-4 flex flex-col gap-4 justify-between">
          <div @click="navigateTo('/products?category_id=2')" class="flex-1 bg-[#1e293b] rounded-xl p-5 text-white flex items-center justify-between gap-4 cursor-pointer hover:shadow-md transition">
            <div>
              <span class="text-[10px] text-sky-400 font-bold uppercase tracking-wider">Penawaran Eksklusif</span>
              <h3 class="text-lg font-bold mt-1">Smartwatch & Aksesoris</h3>
              <p class="text-xs text-gray-300 mt-1">Mulai dari Rp 350.000</p>
              <span class="text-xs font-semibold mt-3 inline-block text-sky-300">Lihat Koleksi →</span>
            </div>
            <img
              :src="products.find(p => p.name.toLowerCase().includes('watch'))?.image_url || products[2]?.image_url || products[0]?.image_url"
              alt="Smartwatch & Aksesoris"
              class="w-24 h-24 sm:w-28 sm:h-28 object-contain rounded-lg bg-white/10 p-2 shrink-0"
            />
          </div>
          <div @click="navigateTo('/products?category_id=3')" class="flex-1 bg-gradient-to-br from-[#c94b4b] to-[#c45b84] rounded-xl p-5 text-white flex items-center justify-between gap-4 cursor-pointer hover:shadow-md transition">
            <div>
              <span class="text-[10px] text-pink-100 font-bold uppercase tracking-wider">Promo Spesial</span>
              <h3 class="text-lg font-bold mt-1">Headphone Wireless Noise Cancelling</h3>
              <p class="text-xs text-pink-100 mt-1">Diskon hingga 40%</p>
              <span class="text-xs font-semibold mt-3 inline-block text-white">Belanja Sekarang →</span>
            </div>
            <img
              :src="products.find(p => p.name.toLowerCase().includes('headphone') || p.name.toLowerCase().includes('speaker'))?.image_url || products[0]?.image_url"
              alt="Headphone Wireless"
              class="w-24 h-24 sm:w-28 sm:h-28 object-contain rounded-lg bg-white/10 p-2 shrink-0"
            />
          </div>
          </div>
        </div>
      </section>

      <!-- 2. Produk Terlaris -->
      <section class="w-full px-4 sm:px-6 lg:px-10">
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-gray-200 gap-3">
            <div class="flex items-center gap-3">
              <div class="w-2.5 h-6 bg-[#EC4899] rounded-full"></div>
              <h2 class="text-lg font-extrabold text-gray-900 tracking-tight uppercase">Produk Terlaris</h2>
            </div>
            <div class="flex items-center gap-2 overflow-x-auto text-xs font-semibold">
              <button @click="activeCategoryTab = null" :class="['px-3 py-1.5 rounded transition whitespace-nowrap', activeCategoryTab === null ? 'bg-[#EC4899] text-white' : 'text-gray-600 hover:text-gray-900 bg-gray-100']">Semua Kategori</button>
              <button v-for="cat in categories.slice(0, 5)" :key="cat.id" @click="activeCategoryTab = cat.id" :class="['px-3 py-1.5 rounded transition whitespace-nowrap', activeCategoryTab === cat.id ? 'bg-[#EC4899] text-white' : 'text-gray-600 hover:text-gray-900 bg-gray-100']">{{ cat.name }}</button>
            </div>
          </div>
          <div v-if="filteredTopSelling.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            <ProductCard v-for="product in filteredTopSelling.slice(0, 6)" :key="product.id" :product="product" />
          </div>
          <div v-else class="text-center py-10 text-gray-400 text-xs">Tidak ada produk di kategori ini.</div>
        </div>
      </section>

     <!-- 3. Bento Tengah: Kategori Populer & Promo Hari Ini -->
    <section id="promo-hari-ini" class="w-full px-4 sm:px-6 lg:px-10 scroll-mt-36">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div class="lg:col-span-5 flex flex-col justify-between gap-4">
          <CategoryGrid :categories="categories" />

          <!-- Pengisi Ruang Kosong di Bawah Kategori Populer (Gradasi Nyala.lab + Dekorasi) -->
          <div class="relative overflow-hidden rounded-xl shadow-sm bg-gradient-to-r from-[#2E1A47] via-[#692954] to-[#B84357] p-5 flex-1 flex flex-col justify-between text-white">
            <!-- Stiker / Ornamen Dekoratif Latar Belakang -->
            <div class="pointer-events-none select-none">
              <span class="absolute -right-3 -bottom-3 text-6xl opacity-15 rotate-12">🎧</span>
              <span class="absolute right-14 top-2 text-3xl opacity-20 -rotate-12">⚡</span>
              <span class="absolute left-1/2 -bottom-2 text-4xl opacity-10">✨</span>
              <div class="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-pink-400/20 blur-xl"></div>
            </div>

            <!-- Header Mini dengan Badge Stiker Lucu -->
            <div class="relative z-10 flex items-center justify-between mb-3">
              <div class="flex items-center gap-2">
                <span class="text-base">🚀</span>
                <span class="text-xs font-extrabold uppercase tracking-wider text-pink-100">Kenapa Belanja di nyala.lab?</span>
              </div>
              <span class="bg-white/20 backdrop-blur-sm border border-white/25 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                ✨ 100% Terpercaya
              </span>
            </div>

            <!-- Grid 4 Keunggulan dengan Gaya Stiker Kaca (Glassmorphism) -->
            <div class="relative z-10 grid grid-cols-2 gap-2.5">
              <div class="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/20 transition">
                <div class="w-9 h-9 rounded-lg bg-white text-[#882D57] flex items-center justify-center text-base shadow-sm shrink-0">🚚</div>
                <div>
                  <div class="text-xs font-bold text-white leading-tight">Gratis Ongkir</div>
                  <div class="text-[10px] text-pink-100/90 mt-0.5">Min. belanja Rp 50rb</div>
                </div>
              </div>

              <div class="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/20 transition">
                <div class="w-9 h-9 rounded-lg bg-white text-[#882D57] flex items-center justify-center text-base shadow-sm shrink-0">🛡️</div>
                <div>
                  <div class="text-xs font-bold text-white leading-tight">Garansi Resmi</div>
                  <div class="text-[10px] text-pink-100/90 mt-0.5">100% Produk Original</div>
                </div>
              </div>

              <div class="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/20 transition">
                <div class="w-9 h-9 rounded-lg bg-white text-[#882D57] flex items-center justify-center text-base shadow-sm shrink-0">💳</div>
                <div>
                  <div class="text-xs font-bold text-white leading-tight">Bayar Aman</div>
                  <div class="text-[10px] text-pink-100/90 mt-0.5">QRIS, E-Wallet & Bank</div>
                </div>
              </div>

              <div class="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/20 transition">
                <div class="w-9 h-9 rounded-lg bg-white text-[#882D57] flex items-center justify-center text-base shadow-sm shrink-0">🎧</div>
                <div>
                  <div class="text-xs font-bold text-white leading-tight">Layanan 24/7</div>
                  <div class="text-[10px] text-pink-100/90 mt-0.5">Siap bantu setiap saat</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7">
          <FlashSaleSection :products="flashSaleProducts" />
        </div>
      </div>
    </section>

    <!-- 4. Banner Promo Lebar -->
    <section class="w-full px-4 sm:px-6 lg:px-10">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div @click="navigateTo('/products?category_id=1')" class="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 text-white flex items-center justify-between cursor-pointer hover:shadow-lg transition">
          <div class="max-w-xs space-y-2">
            <span class="text-[10px] font-bold text-sky-400 uppercase tracking-wider block">Edisi Kreator</span>
            <h3 class="text-xl font-extrabold leading-tight">Workstation & Ultrabook</h3>
            <p class="text-xs text-gray-300">Performa cepat untuk kerja dan kreasi.</p>
          </div>
          <img :src="products[4]?.image_url || products[0]?.image_url" alt="Laptop" class="w-28 h-28 object-contain rounded-lg bg-white/10 p-2" />
        </div>
        <div @click="navigateTo('/products?category_id=2')" class="bg-gradient-to-r from-[#2E1A47] via-[#692954] to-[#B84357] rounded-xl p-6 text-white flex items-center justify-between cursor-pointer hover:shadow-lg transition">
          <div class="max-w-xs space-y-2">
            <span class="text-[10px] font-bold text-pink-200 uppercase tracking-wider block">Promo Spesial</span>
            <h3 class="text-xl font-extrabold leading-tight">Audio & Perangkat Pintar</h3>
            <p class="text-xs text-pink-100">Kualitas suara jernih untuk aktivitas harian.</p>
          </div>
          <img :src="products[0]?.image_url" alt="Audio" class="w-28 h-28 object-contain rounded-lg bg-white/10 p-2" />
        </div>
      </div>
    </section>

    <!-- 5. Produk Unggulan (Grid Sejajar & Penuh) -->
    <section v-if="products.length > 0" class="w-full px-4 sm:px-6 lg:px-10">
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div class="flex items-center justify-between mb-6 pb-3 border-b border-gray-100">
          <h2 class="text-lg font-extrabold text-gray-900 uppercase tracking-tight">Produk Unggulan</h2>
          <NuxtLink to="/products" class="text-xs font-bold text-[#EC4899] hover:underline">Lihat Semua →</NuxtLink>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <!-- Kartu Produk Utama di Kiri (Padat & Proporsional) -->
          <div v-if="featuredHeroProduct" @click="navigateTo(`/products/${featuredHeroProduct.id}`)" class="lg:col-span-4 border border-gray-200 rounded-xl p-5 flex flex-col justify-between hover:border-[#EC4899] hover:shadow-md transition cursor-pointer bg-gradient-to-b from-white to-pink-50/30">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="bg-[#00a651] text-white text-[10px] font-bold px-2.5 py-1 rounded uppercase">Produk Unggulan</span>
                <span class="text-[11px] font-semibold text-[#EC4899]">Stok: {{ featuredHeroProduct.stock || 90 }}</span>
              </div>

              <div class="w-full h-48 bg-white rounded-lg border border-gray-100 mb-4 overflow-hidden flex items-center justify-center p-3">
                <img :src="featuredHeroProduct.image_url?.startsWith('http') ? featuredHeroProduct.image_url : `http://localhost:8080${featuredHeroProduct.image_url}`" :alt="featuredHeroProduct.name" class="w-full h-full object-contain hover:scale-105 transition" />
              </div>

              <div class="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{{ featuredHeroProduct.category?.name || 'Kategori' }}</div>
              <h3 class="text-base font-extrabold text-gray-900 line-clamp-2 mt-1 leading-snug">{{ featuredHeroProduct.name }}</h3>

              <!-- Rating & Terjual -->
              <div class="flex items-center gap-1.5 mt-2">
                <div class="flex text-amber-400 text-xs">★★★★★</div>
                <span class="text-[11px] text-gray-500 font-medium">({{ featuredHeroProduct.rating || '4.8' }}) • Terjual {{ featuredHeroProduct.sold_count || 1530 }}</span>
              </div>

              <p class="text-xs text-gray-600 mt-2.5 line-clamp-3 leading-relaxed">{{ featuredHeroProduct.description }}</p>

              <!-- Info Keunggulan Singkat -->
              <div class="mt-3 pt-3 border-t border-dashed border-gray-200 flex flex-wrap gap-1.5">
                <span class="text-[10px] bg-white border border-gray-200 text-gray-600 px-2 py-0.5 rounded font-medium">✓ Garansi Resmi</span>
                <span class="text-[10px] bg-white border border-gray-200 text-gray-600 px-2 py-0.5 rounded font-medium">✓ Gratis Ongkir</span>
              </div>
            </div>

            <div class="mt-4 pt-3 border-t border-gray-200 flex items-center justify-between gap-2">
              <div>
                <span class="text-lg font-extrabold text-gray-900 block leading-tight">{{ formatRupiah(featuredHeroProduct.discount_price > 0 ? featuredHeroProduct.discount_price : featuredHeroProduct.price) }}</span>
                <span v-if="featuredHeroProduct.discount_price > 0" class="text-xs text-gray-400 line-through">{{ formatRupiah(featuredHeroProduct.price) }}</span>
              </div>
              <button @click.stop="quickAddFeatured" class="bg-[#EC4899] hover:bg-[#DB2777] text-white font-bold px-4 py-2.5 rounded-lg text-xs uppercase transition shrink-0 shadow-sm">+ Keranjang</button>
            </div>
          </div>

          <!-- Grid 6 Produk Sejajar di Kanan (2 Baris x 3 Kolom) -->
          <div class="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
            <ProductCard v-for="product in products.slice(1, 7)" :key="product.id" :product="product" />
          </div>
        </div>
      </div>
    </section>

      <!-- 6. Rekomendasi untuk Anda -->
      <section class="w-full px-4 sm:px-6 lg:px-10">
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between pb-4 mb-5 border-b border-gray-200">
            <div class="flex items-center gap-3">
              <div class="w-2.5 h-6 bg-[#EC4899] rounded-full"></div>
              <h2 class="text-lg font-extrabold text-gray-900 tracking-tight uppercase">Rekomendasi untuk Anda</h2>
            </div>
            <NuxtLink to="/products" class="text-xs text-[#EC4899] hover:underline font-bold">Jelajahi Semua Katalog &rarr;</NuxtLink>
          </div>
          <div v-if="products.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-4">
            <ProductCard v-for="product in products" :key="product.id" :product="product" />
          </div>
        </div>
      </section>
      
  </main>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
import { useApi } from '~/composables/useApi'
import { useFormat } from '~/composables/useFormat'
import { useCartStore } from '~/stores/cart'
import { useAuthStore } from '~/stores/auth'
import { useToast } from '~/composables/useToast'
import type { ProductItem } from '~/components/ProductCard.vue'
import type { CategoryItem } from '~/components/CategoryGrid.vue'
import type { SlideItem } from '~/components/SlideCarousel.vue'

const api = useApi()
const { formatRupiah } = useFormat()
const cartStore = useCartStore()
const authStore = useAuthStore()
const { showToast } = useToast()

const products = ref<ProductItem[]>([])
const flashSaleProducts = ref<ProductItem[]>([])
const categories = ref<CategoryItem[]>([])
const slides = ref<SlideItem[]>([])
const activeCategoryTab = ref<number | null>(null)

// Fallback slides matching modern tech store
const fallbackSlides: SlideItem[] = [
  {
    id: 1,
    title: 'Diskon 30% Sepatu Bola & Perlengkapan Olahraga Terbaru',
    image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    link_url: '/products',
    order_num: 1
  },
  {
    id: 2,
    title: 'Audio Pro 4K & Headphone Studio Generasi Terbaru',
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    link_url: '/products',
    order_num: 2
  },
  {
    id: 3,
    title: 'Smartwatch dengan Layar AMOLED & Sensor Kebugaran',
    image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    link_url: '/products',
    order_num: 3
  }
]

onMounted(async () => {
  try {
    const [prodRes, flashRes, catRes, slideRes]: any = await Promise.all([
      api.get('/products?limit=18'),
      api.get('/products?flash_sale=true&limit=8'),
      api.get('/categories'),
      api.get('/slides')
    ])

    if (prodRes && prodRes.data) products.value = prodRes.data
    if (flashRes && flashRes.data) flashSaleProducts.value = flashRes.data
    if (catRes && catRes.data) categories.value = catRes.data
    if (slideRes && slideRes.data && slideRes.data.length > 0) {
      slides.value = slideRes.data
    } else {
      slides.value = fallbackSlides
    }
  } catch (err) {
    console.error('Error fetching homepage data', err)
    slides.value = fallbackSlides
  }
})

const filteredTopSelling = computed(() => {
  if (activeCategoryTab.value === null) {
    return products.value
  }
  return products.value.filter(p => p.category_id === activeCategoryTab.value)
})

const featuredHeroProduct = computed(() => {
  return products.value[0] || null
})

const quickAddFeatured = async () => {
  if (!featuredHeroProduct.value) return
  if (!authStore.isAuthenticated) {
    showToast('Silakan masuk terlebih dahulu untuk menambahkan produk ke keranjang', 'warning')
    navigateTo('/login')
    return
  }

  const success = await cartStore.addToCart(featuredHeroProduct.value.id, 1)
  if (success) {
    showToast(`${featuredHeroProduct.value.name} berhasil ditambahkan ke keranjang!`, 'success')
  }
}
</script>
