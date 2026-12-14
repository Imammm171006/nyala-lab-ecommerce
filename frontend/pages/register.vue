<template>
  <div class="min-h-screen bg-gradient-to-r from-[#2E1A47] via-[#87366c] to-[#e20783] flex flex-col justify-between">
    <!-- Header Mini Dukamarket -->
    <header class="bg-white py-4 shadow-sm">
      <div class="w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-1.5">
          <span class="text-2xl font-black text-[#233a95] tracking-tight lowercase">
            Nyala<span class="text-yellow-400">.lab</span>
          </span>
          <span class="text-lg font-medium text-gray-800 ml-3">Buat Akun</span>
        </NuxtLink>
        <NuxtLink to="/login" class="text-xs text-[#233a95] hover:underline font-semibold">Sudah punya akun? Masuk</NuxtLink>
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-4 py-10 flex-1 w-full flex items-center justify-center md:justify-between">
      <!-- Left Hero Banner -->
      <div class="hidden md:flex flex-col text-white max-w-md">
        <div class="text-4xl font-black tracking-tight mb-4 leading-tight drop-shadow-md">
          Bergabung ke nyala.lab Sekarang!
        </div>
        <p class="text-blue-100 text-sm leading-relaxed font-light">
          Nikmati pengalaman belanja online yang praktis dengan ribuan produk elektronik, olahraga, dan fesyen, gratis pengiriman kilat, serta diskon mingguan eksklusif khusus member.
        </p>
      </div>

      <!-- Right Register Card -->
      <div class="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md border border-gray-100">
        <h2 class="text-xl font-extrabold text-gray-900 mb-5">Buat Akun Baru</h2>

        <div v-if="errorMessage" class="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded">
          {{ errorMessage }}
        </div>

        <form @submit.prevent="handleRegister" class="space-y-3.5 text-xs">
          <div>
            <label class="block text-gray-700 font-bold mb-1">Nama Panjang</label>
            <input
              v-model="name"
              type="text"
              required
              placeholder="contoh: Budi Santoso"
              class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"
            />
          </div>

          <div>
            <label class="block text-gray-700 font-bold mb-1">Alamat Email</label>
            <input
              v-model="email"
              type="email"
              required
              placeholder="nama@contoh.com"
              class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"
            />
          </div>

          <div>
            <label class="block text-gray-700 font-bold mb-1">No. Telepon</label>
            <input
              v-model="phone"
              type="text"
              placeholder="08xxxxxxxxxx"
              class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"
            />
          </div>

          <div>
            <label class="block text-gray-700 font-bold mb-1">Alamat Pengiriman</label>
            <input
              v-model="address"
              type="text"
              placeholder="Kota / Alamat Pengiriman"
              class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"
            />
          </div>

          <div>
            <label class="block text-gray-700 font-bold mb-1">Kata Sandi</label>
            <input
              v-model="password"
              type="password"
              required
              placeholder="Minimal 6 karakter"
              class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"
            />
          </div>

          <div>
            <label class="block text-gray-700 font-bold mb-1">Konfirmasi Kata Sandi</label>
            <input
              v-model="confirmPassword"
              type="password"
              required
              placeholder="Masukkan ulang kata sandi"
              class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"
            />
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 py-3 rounded font-extrabold text-sm shadow-md transition disabled:opacity-50 tracking-wider uppercase mt-3"
          >
            <span v-if="loading">Membuat akun...</span>
            <span v-else>BUAT AKUN</span>
          </button>
        </form>

        <div class="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-500">
          Sudah punya akun?
          <NuxtLink to="/login" class="text-[#233a95] font-bold hover:underline ml-1">
            Masuk
          </NuxtLink>
        </div>
      </div>
    </main>

    <!-- Footer Mini -->
    <footer class="bg-black/20 text-white/70 py-4 text-center text-xs border-t border-white/10">
      Hak Cipta © 2026 nyala.lab. Seluruh Hak Dilindungi.
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const phone = ref('')
const address = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const errorMessage = ref('')

const handleRegister = async () => {
  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Konfirmasi kata sandi tidak cocok'
    return
  }

  loading.value = true
  errorMessage.value = ''

  const res = await authStore.register({
    name: name.value,
    email: email.value,
    password: password.value,
    phone: phone.value,
    address: address.value
  })

  loading.value = false

  if (res.success) {
    navigateTo('/')
  } else {
    errorMessage.value = res.message
  }
}
</script>
