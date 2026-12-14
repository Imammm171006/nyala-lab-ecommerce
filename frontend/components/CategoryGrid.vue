<template>
  <section class="w-full">
    <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div class="flex items-center justify-between pb-2.5 mb-3 border-b border-gray-200">
        <div class="flex items-center gap-2">
          <div class="w-2 h-5 bg-[#EC4899] rounded-full"></div>
          <h2 class="text-sm font-extrabold text-gray-900 tracking-tight uppercase">Kategori Populer</h2>
        </div>
        <NuxtLink to="/products" class="text-xs text-[#EC4899] hover:underline font-bold flex items-center gap-1">
          <span>Semua</span>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>

      <!-- Categories Grid: 4 Kolom x 2 Baris Ringkas -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <NuxtLink
          v-for="cat in categories"
          :key="cat.id"
          :to="`/products?category_id=${cat.id}`"
          class="flex flex-col items-center text-center p-2 rounded-lg border border-gray-100 hover:border-[#EC4899] hover:bg-pink-50/30 transition group"
        >
          <div class="w-12 h-12 rounded-full overflow-hidden mb-1.5 bg-gray-50 border border-gray-200 flex items-center justify-center">
            <img
              :src="cat.icon_url?.startsWith('http') ? cat.icon_url : `http://localhost:8080${cat.icon_url}`"
              :alt="cat.name"
              class="w-full h-full object-cover group-hover:scale-105 transition"
            />
          </div>
          <span class="text-[11px] font-semibold text-gray-700 group-hover:text-[#EC4899] line-clamp-2 leading-tight">
            {{ cat.name }}
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
export interface CategoryItem {
  id: number
  name: string
  slug: string
  icon_url: string
  description?: string
}

defineProps<{
  categories: CategoryItem[]
}>()
</script>
