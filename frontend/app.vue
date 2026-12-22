<template>
  <div class="min-h-screen flex flex-col justify-between font-sans">
    <NuxtPage />
    <TheToast />
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'

const authStore = useAuthStore()
const cartStore = useCartStore()

onMounted(async () => {
  if (authStore.token) {
    await authStore.fetchMe()
    await cartStore.fetchCart()
  }
})
</script>
<style>
html {
  scroll-behavior: smooth;
}
.page-enter-active {
  transition: opacity 0.35s ease-out, transform 0.35s ease-out;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
</style>