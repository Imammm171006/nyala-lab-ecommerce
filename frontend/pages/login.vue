<template>
 <div class="min-h-screen bg-gradient-to-r from-[#2E1A47] via-[#87366c] to-[#e20783] flex flex-col justify-between">
    <header class="bg-white py-4 shadow-sm">
      <div class="w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-1.5">
          <span class="text-2xl font-black text-[#882D57] tracking-tight lowercase">
            Nyala<span class="text-[#EC4899]">.lab</span>
          </span>
          <span class="text-lg font-medium text-gray-800 ml-3">Masuk</span>
        </NuxtLink>
        <NuxtLink to="/" class="text-xs text-[#882D57] hover:underline font-semibold">Butuh Bantuan?</NuxtLink>
      </div>
    </header>

    <!-- Main Section with nyala.lab Theme -->
    <main class="max-w-6xl mx-auto px-4 py-12 flex-1 w-full flex items-center justify-center md:justify-between gap-12">
      <!-- Left Hero Banner Branding -->
      <div class="hidden md:flex flex-col text-white max-w-md">
        <div class="text-4xl lg:text-5xl font-black tracking-tight mb-4 leading-tight drop-shadow-sm">
          Selamat Datang di nyala.lab Store
        </div>
        <p class="text-pink-100 text-sm leading-relaxed mb-6 font-light">
          Temukan perangkat yang pas untuk kerja, belajar, dan hiburanmu, semuanya di satu tempat.
        </p>

        <!-- Quick Demo Credentials Card -->
        <div class="bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/20 text-xs space-y-3">
          <p class="font-bold text-white uppercase tracking-wider text-[11px] text-[#fcbe00]">
            ⚡ Uji Coba Akun Cepat (Demo):
          </p>
          <div class="flex gap-2">
            <button
              @click="fillAdmin"
              type="button"
              class="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 px-3 rounded font-bold transition"
            >
              Isi Akun Admin
            </button>
            <button
              @click="fillUser"
              type="button"
              class="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 px-3 rounded font-bold transition"
            >
              Isi Akun Pengguna
            </button>
          </div>
        </div>
      </div>

      <!-- Right Login Card -->
      <div class="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md border border-gray-100">
        <h2 class="text-xl font-extrabold text-gray-900 mb-6">Masuk ke Akun</h2>

        <div v-if="errorMessage" class="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded">
          {{ errorMessage }}
        </div>

        <form @submit.prevent="handleLogin" class="space-y-4 text-xs">
          <div>
            <label class="block text-gray-700 font-bold mb-1">Alamat Email</label>
            <input
              v-model="email"
              type="email"
              required
              placeholder="admin@nyala.lab atau user@nyala.lab"
              class="w-full px-3.5 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"
            />
          </div>

          <div>
            <label class="block text-gray-700 font-bold mb-1">Kata Sandi</label>
            <input
              v-model="password"
              type="password"
              required
              placeholder="Masukkan kata sandi (default: password123)"
              class="w-full px-3.5 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"
            />
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 py-3 rounded font-extrabold text-sm shadow-md transition disabled:opacity-50 tracking-wider uppercase mt-2"
          >
            <span v-if="loading">Sedang masuk...</span>
            <span v-else>MASUK</span>
          </button>
        </form>

        <div class="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-500">
          Belum punya akun?
          <NuxtLink to="/register" class="text-[#233a95] font-bold hover:underline ml-1">
            Buat akun
          </NuxtLink>
        </div>

        <!-- Mobile Demo Buttons -->
        <div class="mt-4 pt-3 border-t border-gray-100 md:hidden flex gap-2 text-xs">
          <button
            @click="fillAdmin"
            type="button"
            class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 rounded font-medium transition"
          >
            Demo Admin
          </button>
          <button
            @click="fillUser"
            type="button"
            class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 rounded font-medium transition"
          >
            Demo Pelanggan
          </button>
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

const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

const fillAdmin = () => {
  email.value = 'admin@nyala.lab'
  password.value = 'password123'
}

const fillUser = () => {
  email.value = 'user@nyala.lab'
  password.value = 'password123'
}

const handleLogin = async () => {
  loading.value = true
  errorMessage.value = ''

  const res = await authStore.login({
    email: email.value,
    password: password.value
  })

  loading.value = false

  if (res.success) {
    if (res.user?.role === 'admin') {
      navigateTo('/admin')
    } else {
      navigateTo('/')
    }
  } else {
    errorMessage.value = res.message
  }
}
</script>
