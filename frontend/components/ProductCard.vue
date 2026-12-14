<script setup>
const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})
const cartStore = useCartStore()
const emit = defineEmits(['add-to-cart', 'toggle-wishlist'])

const wishlisted = ref(false)

// Sesuaikan nama field di sini kalau data produkmu beda
const name = computed(() => props.product.name || props.product.title || 'Produk')
const image = computed(() => {
  const raw = props.product.image_url || props.product.image || props.product.thumbnail || props.product.images?.[0]
  if (!raw) return '/placeholder.png'
  return raw.startsWith('http') ? raw : `http://localhost:8080${raw}`
})
const category = computed(() => props.product.category?.name || props.product.category || '')
const price = computed(() => Number(props.product.price || 0))
const oldPrice = computed(() => Number(props.product.old_price || props.product.oldPrice || 0))

const discount = computed(() => {
  if (oldPrice.value > price.value && oldPrice.value > 0) {
    return Math.round(((oldPrice.value - price.value) / oldPrice.value) * 100)
  }
  return 0
})

const formatRupiah = (value) =>
  'Rp' + Number(value).toLocaleString('id-ID')

const toggleWishlist = () => {
  wishlisted.value = !wishlisted.value
  emit('toggle-wishlist', props.product)
}
</script>

<template>
  <article class="group">
    <!-- Gambar -->
    <div class="relative aspect-square overflow-hidden rounded-3xl bg-blush-50">
      <NuxtLink :to="`/products/${product.id}`">
        <img
          :src="image"
          :alt="name"
          loading="lazy"
          class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </NuxtLink>

      <!-- Label diskon -->
      <span
        v-if="discount"
        class="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-blush-600 backdrop-blur"
      >
        -{{ discount }}%
      </span>

      <!-- Tombol wishlist -->
      <button
        type="button"
        aria-label="Simpan ke favorit"
        class="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur transition hover:bg-white"
        @click="toggleWishlist"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          class="h-4 w-4"
          :class="wishlisted ? 'fill-blush-500 stroke-blush-500' : 'fill-none stroke-ink'"
          stroke-width="1.8"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
          />
        </svg>
      </button>

      <!-- Tombol keranjang (muncul saat hover) -->
      <button
        type="button"
        class="absolute bottom-3 left-3 right-3 translate-y-3 rounded-full bg-ink py-3 text-sm font-medium text-white opacity-0 transition duration-300 hover:bg-blush-600 group-hover:translate-y-0 group-hover:opacity-100"
        @click.stop.prevent="cartStore.addToCart(product.id, 1)"      >
        Tambah ke Keranjang
      </button>
    </div>

    <!-- Info produk -->
    <div class="mt-4 px-1">
      <p v-if="category" class="text-xs uppercase tracking-widest text-ink/50">
        {{ category }}
      </p>

      <NuxtLink :to="`/product/${product.slug || product.id}`">
        <h3 class="mt-1 line-clamp-2 text-base font-medium leading-snug transition hover:text-blush-600">
          {{ name }}
        </h3>
      </NuxtLink>

      <div class="mt-2 flex items-baseline gap-2">
        <span class="text-sm font-semibold text-blush-600">
          {{ formatRupiah(price) }}
        </span>
        <span v-if="oldPrice > price" class="text-xs text-ink/40 line-through">
          {{ formatRupiah(oldPrice) }}
        </span>
      </div>
    </div>
  </article>
</template>