<template>
  <section class="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
    <div>
      <span class="mb-5 inline-block rounded-full bg-blush-100 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-blush-600">
        Koleksi Baru
      </span>
      <h1 class="text-5xl leading-[1.05] md:text-7xl">
        Teknologi yang <em class="text-blush-500">terasa tenang.</em>
      </h1>
      <p class="mt-6 max-w-md text-lg text-ink/70">
        Perangkat pilihan dengan desain rapi, garansi resmi, dan pengiriman cepat ke seluruh Indonesia.
      </p>
      <div class="mt-9 flex items-center gap-4">
        <NuxtLink to="/shop" class="rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white transition hover:bg-blush-600">
          Jelajahi Koleksi
        </NuxtLink>
        <NuxtLink to="/about" class="text-sm font-medium underline underline-offset-4 hover:text-blush-600">
          Tentang kami
        </NuxtLink>
      </div>
    </div>
    <div class="aspect-[4/5] overflow-hidden rounded-4xl bg-blush-100">
      <img src="/hero.jpg" alt="Produk unggulan" class="h-full w-full object-cover" />
    </div>
  </section>
</template>