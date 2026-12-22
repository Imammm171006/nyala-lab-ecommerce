<template>
  <header class="sticky top-0 z-50">
    <div class="bg-[#1A0F2E] text-white text-[12px] py-1.5 border-b border-white/10">
      <div class="w-full px-4 sm:px-6 lg:px-10 flex flex-wrap justify-between items-center gap-2">
        <div class="flex items-center space-x-4 text-white/80">
          <span>Bahasa: <strong class="text-white">Bahasa Indonesia</strong></span>
          <span class="text-white/20">|</span>
          <span>Mata Uang: <strong class="text-white">IDR (Rp)</strong></span>
          <span class="text-white/20 hidden sm:inline">|</span>
          <span class="hidden sm:inline">Butuh Bantuan? <strong class="text-white">+62 1237 4568 89</strong></span>
        </div>
        <div class="flex items-center space-x-4 text-white/80">
          <a href="#tentang-kami" @click.prevent="scrollToAbout" class="hover:text-pink-300 transition cursor-pointer">Tentang Kami</a>
          <span class="text-white/20">|</span>
          <NuxtLink to="/orders" class="hover:text-pink-300 transition">Lacak Orderan</NuxtLink>
          <span class="text-white/20">|</span>
          <NuxtLink to="/" class="hover:text-pink-300 transition">Hubungi Kami</NuxtLink>
          <span class="text-white/20">|</span>
          <NuxtLink to="/" class="hover:text-pink-300 transition">FAQ</NuxtLink>
          <template v-if="authStore.isAdmin">
            <span class="text-white/20">|</span>
            <NuxtLink to="/admin" class="bg-[#EC4899] text-white font-bold px-2.5 py-0.5 rounded text-[11px] hover:bg-[#DB2777] transition">Admin Panel</NuxtLink>
          </template>
        </div>
      </div>
    </div>

    <div class="bg-gradient-to-r from-[#2E1A47] via-[#87366c] to-[#e20783] pt-4 pb-8 text-white">
      <div class="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-4">
        <div class="lg:col-span-5 flex items-center gap-2.5 order-2 lg:order-1">
          <div class="relative group flex-shrink-0">
            <button class="bg-white text-[#2E1A47] hover:bg-pink-50 font-bold py-2.5 px-3.5 rounded-full flex items-center gap-2 transition shadow-sm text-xs">
              <svg class="w-4 h-4 text-[#EC4899]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              <span class="tracking-wider uppercase font-extrabold text-[11px]">PILIH KATEGORI</span>
            </button>
            <div class="absolute left-0 top-full w-60 bg-white text-gray-800 shadow-xl border border-gray-100 rounded-xl py-2 hidden group-hover:block z-50 text-xs">
              <NuxtLink v-for="cat in categories" :key="cat.id" :to="`/products?category_id=${cat.id}`" class="px-4 py-2.5 hover:bg-pink-50 hover:text-[#EC4899] flex items-center justify-between transition font-medium"><span>{{ cat.name }}</span></NuxtLink>
              <NuxtLink to="/products" class="px-4 py-2.5 bg-gray-50 text-[#EC4899] font-bold block text-center mt-1 hover:bg-pink-50 transition">Lihat Semua Kategori &rarr;</NuxtLink>
            </div>
          </div>

          <form @submit.prevent="handleSearch" class="flex-1 bg-white rounded-full overflow-hidden flex items-center shadow-sm p-0.5">
            <select v-model="selectedCategory" class="hidden sm:block bg-transparent text-gray-700 text-[11px] py-2 pl-3 pr-2 font-semibold border-r border-gray-200 focus:outline-none cursor-pointer max-w-[125px] truncate">
              <option value="">Semua Kategori</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
            </select>
            <input v-model="searchQuery" type="text" placeholder="Aku mau belanja..." class="flex-1 px-3 py-1.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none min-w-0" />
            <button type="submit" class="bg-[#EC4899] hover:bg-[#DB2777] text-white w-8 h-8 rounded-full transition flex items-center justify-center flex-shrink-0 cursor-pointer" title="Cari">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
          </form>
        </div>

        <div class="lg:col-span-2 flex justify-center order-1 lg:order-2">
          <NuxtLink to="/" class="flex items-center gap-1.5 group">
            <span class="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans lowercase drop-shadow-sm">nyala<span class="text-pink-200">.lab</span></span>
            <div class="w-2.5 h-2.5 rounded-full bg-yellow-300 mb-3"></div>
          </NuxtLink>
        </div>

        <div class="lg:col-span-5 flex items-center justify-end gap-2.5 order-3">
          <div class="relative group cursor-pointer">
            <div class="flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 px-3 py-1.5 rounded-full transition">
              <div class="w-7 h-7 rounded-full bg-white text-[#87366c] flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              </div>
              <div class="text-left leading-tight hidden sm:block">
                <span class="text-[10px] text-pink-100 block">{{ authStore.isAuthenticated ? 'Halo,' : 'Masuk' }}</span>
                <span class="text-xs font-bold text-white block max-w-[115px] truncate">{{ authStore.isAuthenticated ? authStore.user?.name : 'Akun Saya' }}</span>
              </div>
            </div>
            <div class="absolute right-0 mt-2 w-52 bg-white text-gray-800 rounded-xl shadow-xl border border-gray-100 py-2 hidden group-hover:block z-50 text-xs">
              <template v-if="authStore.isAuthenticated">
                <div class="px-4 py-2 border-b border-gray-100 text-gray-500">Masuk sebagai <br /><strong class="text-gray-900 font-semibold truncate block">{{ authStore.user?.email }}</strong></div>
                <NuxtLink to="/orders" class="block px-4 py-2 hover:bg-pink-50 hover:text-[#EC4899] font-medium">Pesanan & Lacak Pengiriman</NuxtLink>
                <NuxtLink v-if="authStore.isAdmin" to="/admin" class="block px-4 py-2 hover:bg-pink-50 hover:text-[#EC4899] font-medium">Panel Kontrol Admin</NuxtLink>
                <button @click="authStore.logout" class="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 font-semibold transition border-t border-gray-100 mt-1">Keluar</button>
              </template>
              <template v-else>
                <NuxtLink to="/login" class="block px-4 py-2 hover:bg-pink-50 hover:text-[#EC4899] font-semibold">Masuk</NuxtLink>
                <NuxtLink to="/register" class="block px-4 py-2 hover:bg-pink-50 hover:text-[#EC4899] font-semibold">Buat akun</NuxtLink>
              </template>
            </div>
          </div>

          <NuxtLink to="/wishlist" class="flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 px-3 py-1.5 rounded-full transition">
            <div class="relative">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
              <span class="absolute -top-1.5 -right-2 bg-yellow-300 text-[#2E1A47] text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">{{ wishlistStore.totalCount }}</span>
            </div>
            <div class="text-left leading-tight hidden xl:block"><span class="text-[10px] text-pink-100 block">Favorit</span><span class="text-xs font-bold text-white block">{{ wishlistStore.totalCount }}</span></div>
          </NuxtLink>

          <NuxtLink to="/cart" class="flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 px-3.5 py-1.5 rounded-full transition">
            <div class="relative">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
              <span class="absolute -top-1.5 -right-2 bg-yellow-300 text-[#2E1A47] text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">{{ cartStore.totalCount }}</span>
            </div>
            <div class="text-left leading-tight hidden md:block"><span class="text-[10px] text-pink-100 block">Keranjang</span><span class="text-xs font-bold text-white block">{{ formatRupiah(cartStore.totalPrice) }}</span></div>
          </NuxtLink>
        </div>
      </div>
    </div>

    <div class="relative z-20 -mt-5 px-4 sm:px-6 lg:px-10 mb-2">
   <div class="max-w-5xl mx-auto bg-white rounded-full shadow-lg border border-gray-100 py-2 px-6 flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-xs font-bold text-gray-700 uppercase tracking-wide">
      <NuxtLink to="/" @click="scrollToTop" class="hover:text-[#EC4899] transition">BERANDA</NuxtLink>
        <a href="#tentang-kami" @click.prevent="scrollToAbout" class="hover:text-[#EC4899] transition cursor-pointer">TENTANG KAMI</a>
        <NuxtLink to="/products" @click="scrollToTop" class="hover:text-[#EC4899] transition">BELANJA</NuxtLink>
        <a href="/#promo-hari-ini" @click.prevent="scrollToPromo" class="text-[#EC4899] hover:text-[#87366c] transition cursor-pointer">PROMO HARI INI</a>
        <NuxtLink to="/orders" @click="scrollToTop" class="hover:text-[#EC4899] transition">PESANAN SAYA</NuxtLink>
     <span class="bg-gradient-to-r from-[#e20783] to-[#EC4899] text-white text-[11px] font-semibold px-3.5 py-1 rounded-full normal-case shadow-sm">
       ⚡ Gratis Ongkir Min. Rp 50.000
     </span>
   </div>
 </div>
  </header>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useWishlistStore } from '~/stores/wishlist'
import { useFormat } from '~/composables/useFormat'
import { useApi } from '~/composables/useApi'

const authStore = useAuthStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const { formatRupiah } = useFormat()
const api = useApi()
const scrollToAbout = () => {
  const el = document.getElementById('tentang-kami') || document.querySelector('footer')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }
}
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
const searchQuery = ref('')
const selectedCategory = ref('')
const categories = ref<any[]>([])
const route = useRoute()
const scrollToPromo = async () => {
  if (route.path !== '/') {
    await navigateTo('/')
    setTimeout(() => {
      document.getElementById('promo-hari-ini')?.scrollIntoView({ behavior: 'smooth' })
    }, 350)
  } else {
    document.getElementById('promo-hari-ini')?.scrollIntoView({ behavior: 'smooth' })
  }
}


onMounted(async () => {
  if (route.query.q) {
    searchQuery.value = String(route.query.q)
  }
  if (route.query.category_id) {
    selectedCategory.value = String(route.query.category_id)
  }
  if (authStore.isAuthenticated) {
    cartStore.fetchCart()
  }

  // Fetch categories for search selector & department menu
  try {
    const res: any = await api.get('/categories')
    if (res && res.data) {
      categories.value = res.data
    }
  } catch (err) {
    console.error('Failed to load header categories', err)
  }
})

const handleSearch = () => {
  const query: Record<string, string> = {}
  if (searchQuery.value.trim()) {
    query.q = searchQuery.value.trim()
  }
  if (selectedCategory.value) {
    query.category_id = selectedCategory.value
  }

  navigateTo({
    path: '/products',
    query
  })
}
</script>
