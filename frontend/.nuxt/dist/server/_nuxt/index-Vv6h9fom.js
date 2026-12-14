import { _ as _sfc_main$4, a as _sfc_main$6 } from "./TheFooter-CFXLPPPx.js";
import { defineComponent, ref, mergeProps, unref, useSSRContext, withCtx, createVNode, openBlock, createBlock, toDisplayString, computed, createTextVNode } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderStyle, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderComponent } from "vue/server-renderer";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/hookable/dist/index.mjs";
import { c as useApi, a as useCartStore, u as useAuthStore, b as useToast } from "../server.mjs";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { _ as _sfc_main$5 } from "./ProductCard-ClI9QCnp.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-D1cV7UDy.js";
import { u as useFormat } from "./useFormat-Dh4jVfWy.js";
import "pinia";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/unctx/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/h3/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/defu/dist/defu.mjs";
import "vue-router";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ufo/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/klona/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/cookie-es/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/destr/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ohash/dist/index.mjs";
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "SlideCarousel",
  __ssrInlineRender: true,
  props: {
    slides: {}
  },
  setup(__props) {
    const currentSlide = ref(0);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full" }, _attrs))} data-v-98cf28d4><div class="relative rounded-2xl overflow-hidden shadow-sm h-64 sm:h-80 md:h-96 bg-gradient-to-r from-[#1e293b] via-[#312e81] to-[#be185d]" data-v-98cf28d4>`);
      if (__props.slides.length > 0) {
        _push(`<div class="w-full h-full relative" data-v-98cf28d4><!--[-->`);
        ssrRenderList(__props.slides, (slide, index) => {
          _push(`<div class="absolute inset-0 w-full h-full flex items-center justify-between px-6 sm:px-10 md:px-12" style="${ssrRenderStyle(unref(currentSlide) === index ? null : { display: "none" })}" data-v-98cf28d4><div class="z-10 max-w-lg space-y-2.5 sm:space-y-3" data-v-98cf28d4><span class="inline-block bg-[#2E5AAB] text-white font-black text-[11px] uppercase tracking-wider px-3 py-1 rounded-sm" data-v-98cf28d4> PRODUK TERBARU </span><h2 class="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-tight uppercase text-white" data-v-98cf28d4>${ssrInterpolate(slide.title)}</h2><p class="text-xs sm:text-sm bg-black/40 text-white font-normal px-3 py-2 rounded max-w-md hidden sm:block" data-v-98cf28d4> Temukan koleksi terbaru dengan harga terbaik, garansi resmi, dan pengiriman ke seluruh Indonesia. </p><div data-v-98cf28d4><button class="bg-[#2E5AAB] hover:bg-[#1e40af] text-white font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-sm inline-flex items-center gap-2 transition shadow-sm" data-v-98cf28d4><span data-v-98cf28d4>BELANJA SEKARANG</span><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-98cf28d4><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" data-v-98cf28d4></path></svg></button></div></div><div class="relative w-40 sm:w-64 md:w-80 aspect-square flex items-center justify-center" data-v-98cf28d4><img${ssrRenderAttr("src", slide.image_url?.startsWith("http") ? slide.image_url : `http://localhost:8080${slide.image_url}`)}${ssrRenderAttr("alt", slide.title)} class="w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500" data-v-98cf28d4></div></div>`);
        });
        _push(`<!--]--><div class="absolute bottom-4 left-6 sm:left-10 flex items-center gap-2 z-20" data-v-98cf28d4><!--[-->`);
        ssrRenderList(__props.slides, (_, index) => {
          _push(`<button class="${ssrRenderClass([
            "h-2 rounded-full transition-all duration-300",
            unref(currentSlide) === index ? "w-7 bg-[#2E5AAB]" : "w-2 bg-white/50 hover:bg-white"
          ])}"${ssrRenderAttr("aria-label", `Slide ${index + 1}`)} data-v-98cf28d4></button>`);
        });
        _push(`<!--]--></div><button class="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/60 text-white items-center justify-center z-20 transition" aria-label="Sebelumnya" data-v-98cf28d4> ‹ </button><button class="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/60 text-white items-center justify-center z-20 transition" aria-label="Berikutnya" data-v-98cf28d4> › </button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4 bg-white rounded-xl border border-gray-200 p-4 shadow-sm" data-v-98cf28d4><div class="flex items-center gap-3" data-v-98cf28d4><div class="w-10 h-10 rounded-full bg-rose-50 text-[#EC4899] flex items-center justify-center flex-shrink-0" data-v-98cf28d4><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-98cf28d4><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" data-v-98cf28d4></path></svg></div><div data-v-98cf28d4><h4 class="text-xs font-extrabold text-gray-900 uppercase" data-v-98cf28d4>Gratis Pengiriman</h4><p class="text-[11px] text-gray-500" data-v-98cf28d4>Untuk semua pesanan di atas Rp 50.000</p></div></div><div class="flex items-center gap-3" data-v-98cf28d4><div class="w-10 h-10 rounded-full bg-rose-50 text-[#EC4899] flex items-center justify-center flex-shrink-0" data-v-98cf28d4><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-98cf28d4><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" data-v-98cf28d4></path></svg></div><div data-v-98cf28d4><h4 class="text-xs font-extrabold text-gray-900 uppercase" data-v-98cf28d4>Pengembalian 30 Hari</h4><p class="text-[11px] text-gray-500" data-v-98cf28d4>Jika barang memiliki kendala</p></div></div><div class="flex items-center gap-3" data-v-98cf28d4><div class="w-10 h-10 rounded-full bg-rose-50 text-[#EC4899] flex items-center justify-center flex-shrink-0" data-v-98cf28d4><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-98cf28d4><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" data-v-98cf28d4></path></svg></div><div data-v-98cf28d4><h4 class="text-xs font-extrabold text-gray-900 uppercase" data-v-98cf28d4>Pembayaran Aman</h4><p class="text-[11px] text-gray-500" data-v-98cf28d4>100% Pembayaran terlindungi</p></div></div><div class="flex items-center gap-3" data-v-98cf28d4><div class="w-10 h-10 rounded-full bg-rose-50 text-[#EC4899] flex items-center justify-center flex-shrink-0" data-v-98cf28d4><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-98cf28d4><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" data-v-98cf28d4></path></svg></div><div data-v-98cf28d4><h4 class="text-xs font-extrabold text-gray-900 uppercase" data-v-98cf28d4>Layanan Pelanggan 24/7</h4><p class="text-[11px] text-gray-500" data-v-98cf28d4>Layanan bantuan khusus</p></div></div></div></div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SlideCarousel.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-98cf28d4"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "CategoryGrid",
  __ssrInlineRender: true,
  props: {
    categories: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "w-full px-4 sm:px-6 lg:px-10 my-8" }, _attrs))}><div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6"><div class="flex items-center justify-between pb-4 mb-5 border-b border-gray-200"><div class="flex items-center gap-3"><div class="w-2.5 h-6 bg-[#EC4899] rounded-full"></div><h2 class="text-lg font-extrabold text-gray-900 tracking-tight uppercase"> Kategori Populer </h2></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "text-xs text-[ ] hover:underline font-bold flex items-center gap-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>Lihat Semua Kategori</span><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"${_scopeId}></path></svg>`);
          } else {
            return [
              createVNode("span", null, "Lihat Semua Kategori"),
              (openBlock(), createBlock("svg", {
                class: "w-3.5 h-3.5",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2.5",
                  d: "M9 5l7 7-7 7"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-4"><!--[-->`);
      ssrRenderList(__props.categories, (cat) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: cat.id,
          to: `/products?category_id=${cat.id}`,
          class: "flex flex-col items-center text-center p-3 rounded-lg border border-gray-100 hover:border-[#9D4E6B] hover:shadow-md transition group cursor-pointer bg-white"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="w-16 h-16 rounded-full overflow-hidden mb-2.5 bg-gray-50 border border-gray-200 flex items-center justify-center p-1.5 group-hover:scale-105 transition-transform duration-300"${_scopeId}><img${ssrRenderAttr("src", cat.icon_url || "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200")}${ssrRenderAttr("alt", cat.name)} class="w-full h-full object-cover rounded-full" loading="lazy"${_scopeId}></div><span class="text-xs text-gray-800 font-semibold group-hover:text-[#9D4E6B] transition line-clamp-2 leading-tight"${_scopeId}>${ssrInterpolate(cat.name)}</span>`);
            } else {
              return [
                createVNode("div", { class: "w-16 h-16 rounded-full overflow-hidden mb-2.5 bg-gray-50 border border-gray-200 flex items-center justify-center p-1.5 group-hover:scale-105 transition-transform duration-300" }, [
                  createVNode("img", {
                    src: cat.icon_url || "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200",
                    alt: cat.name,
                    class: "w-full h-full object-cover rounded-full",
                    loading: "lazy"
                  }, null, 8, ["src", "alt"])
                ]),
                createVNode("span", { class: "text-xs text-gray-800 font-semibold group-hover:text-[#9D4E6B] transition line-clamp-2 leading-tight" }, toDisplayString(cat.name), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CategoryGrid.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "FlashSaleSection",
  __ssrInlineRender: true,
  props: {
    products: {}
  },
  setup(__props) {
    const { formatRupiah, calcDiscountPercent } = useFormat();
    const days = ref("02");
    const hours = ref("14");
    const minutes = ref("35");
    const seconds = ref("48");
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.products.length > 0) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "w-full px-4 sm:px-6 lg:px-10 my-8" }, _attrs))}><div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden p-6"><div class="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-5 border-b border-gray-200 gap-4"><div class="flex items-center gap-3"><div class="w-2.5 h-6 bg-[#233a95] rounded-full"></div><h2 class="text-lg sm:text-xl font-extrabold text-gray-900 tracking-tight uppercase"> Promo Hari Ini </h2></div><div class="flex items-center gap-2"><span class="text-xs text-gray-500 font-medium mr-1 hidden sm:inline">Segera! Penawaran berakhir dalam:</span><div class="flex items-center gap-1.5 text-xs font-bold text-white"><div class="bg-[#e11d48] px-2 py-1 rounded text-center min-w-[32px]"><span class="block leading-none text-xs">${ssrInterpolate(unref(days))}</span><span class="block text-[8px] uppercase tracking-tighter opacity-80">Hari</span></div><span class="text-gray-400 font-bold">:</span><div class="bg-[#e11d48] px-2 py-1 rounded text-center min-w-[32px]"><span class="block leading-none text-xs">${ssrInterpolate(unref(hours))}</span><span class="block text-[8px] uppercase tracking-tighter opacity-80">Jam</span></div><span class="text-gray-400 font-bold">:</span><div class="bg-[#e11d48] px-2 py-1 rounded text-center min-w-[32px]"><span class="block leading-none text-xs">${ssrInterpolate(unref(minutes))}</span><span class="block text-[8px] uppercase tracking-tighter opacity-80">Menit</span></div><span class="text-gray-400 font-bold">:</span><div class="bg-[#e11d48] px-2 py-1 rounded text-center min-w-[32px]"><span class="block leading-none text-xs">${ssrInterpolate(unref(seconds))}</span><span class="block text-[8px] uppercase tracking-tighter opacity-80">Detik</span></div></div></div></div><div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"><!--[-->`);
        ssrRenderList(__props.products.slice(0, 6), (item) => {
          _push(`<div class="bg-white rounded border border-gray-100 hover:border-[#233a95]/30 hover:shadow-md transition p-3 flex flex-col justify-between cursor-pointer group"><div class="flex justify-between items-center mb-2">`);
          if (unref(calcDiscountPercent)(item.price, item.discount_price) > 0) {
            _push(`<span class="bg-[#00a651] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm"> -${ssrInterpolate(unref(calcDiscountPercent)(item.price, item.discount_price))}% </span>`);
          } else {
            _push(`<span class="text-[10px] text-transparent">.</span>`);
          }
          _push(`</div><div class="relative w-full aspect-square bg-gray-50 rounded overflow-hidden flex items-center justify-center mb-3"><img${ssrRenderAttr("src", item.image_url)}${ssrRenderAttr("alt", item.name)} class="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300" loading="lazy"></div><div><div class="text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-wider">${ssrInterpolate(item.category?.name || "Promo")}</div><h3 class="text-xs sm:text-[13px] font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-[#233a95] transition">${ssrInterpolate(item.name)}</h3><div class="flex items-center gap-1 my-2"><div class="flex text-[#fcbe00]"><!--[-->`);
          ssrRenderList(5, (i) => {
            _push(`<svg class="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
          });
          _push(`<!--]--></div><span class="text-[10px] font-bold text-gray-500">(${ssrInterpolate(item.rating || "4.9")})</span></div><div class="flex items-baseline gap-2 mb-3"><span class="text-sm font-bold text-gray-900 group-hover:text-[#233a95] transition">${ssrInterpolate(unref(formatRupiah)(item.discount_price > 0 ? item.discount_price : item.price))}</span>`);
          if (item.discount_price > 0 && item.price > item.discount_price) {
            _push(`<span class="text-[11px] text-gray-400 line-through">${ssrInterpolate(unref(formatRupiah)(item.price))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div><div class="flex justify-between text-[10px] text-gray-500 mb-1 font-medium"><span>Terjual: ${ssrInterpolate(item.sold_count)}</span><span>Tersedia: ${ssrInterpolate(item.stock)}</span></div><div class="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden"><div class="bg-[#233a95] h-full rounded-full transition-all" style="${ssrRenderStyle({ width: `${Math.min(100, Math.max(20, item.sold_count % 100))}%` })}"></div></div></div></div></div>`);
        });
        _push(`<!--]--></div></div></section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/FlashSaleSection.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const { formatRupiah } = useFormat();
    useCartStore();
    useAuthStore();
    useToast();
    const products = ref([]);
    const flashSaleProducts = ref([]);
    const categories = ref([]);
    const slides = ref([]);
    const activeCategoryTab = ref(null);
    const filteredTopSelling = computed(() => {
      if (activeCategoryTab.value === null) {
        return products.value;
      }
      return products.value.filter((p) => p.category_id === activeCategoryTab.value);
    });
    const featuredHeroProduct = computed(() => {
      return products.value[0] || null;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TheHeader = _sfc_main$4;
      const _component_SlideCarousel = __nuxt_component_1;
      const _component_ProductCard = _sfc_main$5;
      const _component_CategoryGrid = _sfc_main$2;
      const _component_FlashSaleSection = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_TheFooter = _sfc_main$6;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#f4f5f8] flex flex-col justify-between" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
      _push(`<main class="flex-1 pb-16 space-y-8"><section class="w-full px-4 sm:px-6 lg:px-10 pt-4"><div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"><div class="lg:col-span-8">`);
      _push(ssrRenderComponent(_component_SlideCarousel, { slides: unref(slides) }, null, _parent));
      _push(`</div><div class="lg:col-span-4 flex flex-col gap-4 justify-between"><div class="flex-1 bg-[#1e293b] text-white rounded-2xl p-6 flex flex-col justify-center cursor-pointer hover:opacity-95 transition"><span class="text-xs text-sky-400 font-bold uppercase tracking-wider">PENAWARAN EKSKLUSIF</span><h3 class="text-lg font-bold mt-1">Smartwatch &amp; Aksesoris</h3><p class="text-xs text-gray-300 mt-1">Mulai dari Rp 350.000</p><span class="text-xs font-semibold mt-3 inline-block">Lihat Koleksi →</span></div><div class="flex-1 bg-[#e11d48] text-white rounded-2xl p-6 flex flex-col justify-center cursor-pointer hover:opacity-95 transition"><span class="text-xs text-rose-200 font-bold uppercase tracking-wider">PROMO SPESIAL</span><h3 class="text-lg font-bold mt-1">Headphone Wireless Noise Cancelling</h3><p class="text-xs text-rose-100 mt-1">Diskon hingga 40%</p><span class="text-xs font-semibold mt-3 inline-block">Belanja Sekarang →</span></div></div></div></section><section class="w-full px-4 sm:px-6 lg:px-10"><div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6"><div class="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-gray-200 gap-3"><div class="flex items-center gap-3"><div class="w-2.5 h-6 bg-[#EC4899] rounded-full"></div><h2 class="text-lg font-extrabold text-gray-900 tracking-tight uppercase">Produk Terlaris</h2></div><div class="flex items-center gap-2 overflow-x-auto text-xs font-semibold"><button class="${ssrRenderClass(["px-3 py-1.5 rounded transition whitespace-nowrap", unref(activeCategoryTab) === null ? "bg-[#EC4899] text-white" : "text-gray-600 hover:text-gray-900 bg-gray-100"])}">Semua Kategori</button><!--[-->`);
      ssrRenderList(unref(categories).slice(0, 5), (cat) => {
        _push(`<button class="${ssrRenderClass(["px-3 py-1.5 rounded transition whitespace-nowrap", unref(activeCategoryTab) === cat.id ? "bg-[#EC4899] text-white" : "text-gray-600 hover:text-gray-900 bg-gray-100"])}">${ssrInterpolate(cat.name)}</button>`);
      });
      _push(`<!--]--></div></div>`);
      if (unref(filteredTopSelling).length > 0) {
        _push(`<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-4"><!--[-->`);
        ssrRenderList(unref(filteredTopSelling).slice(0, 6), (product) => {
          _push(ssrRenderComponent(_component_ProductCard, {
            key: product.id,
            product
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="text-center py-10 text-gray-400 text-xs">Tidak ada produk di kategori ini.</div>`);
      }
      _push(`</div></section><section class="w-full px-4 sm:px-6 lg:px-10"><div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"><div class="lg:col-span-7">`);
      _push(ssrRenderComponent(_component_CategoryGrid, { categories: unref(categories) }, null, _parent));
      _push(`</div><div class="lg:col-span-5">`);
      _push(ssrRenderComponent(_component_FlashSaleSection, { products: unref(flashSaleProducts) }, null, _parent));
      _push(`</div></div></section><section class="w-full px-4 sm:px-6 lg:px-10"><div class="grid grid-cols-1 md:grid-cols-2 gap-6"><div class="bg-gradient-to-r from-gray-900 to-gray-800 rounded-lg p-7 text-white flex items-center justify-between cursor-pointer hover:shadow-lg transition group"><div class="max-w-xs space-y-2"><span class="text-[10px] font-bold text-sky-400 uppercase tracking-wider block">Edisi Spesial</span><h3 class="text-xl font-extrabold leading-tight">Workstation &amp; Ultrabook</h3><p class="text-xs text-gray-300">Performa cepat untuk kerja dan kreasi.</p><span class="inline-block pt-2 text-xs font-bold text-sky-400 underline">Lihat Koleksi →</span></div><img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&amp;auto=format&amp;fit=crop&amp;q=80" alt="Ultrabook" class="w-36 h-28 object-contain"></div><div class="bg-gradient-to-r from-[#991b1b] to-[#dc2626] rounded-lg p-7 text-white flex items-center justify-between cursor-pointer hover:shadow-lg transition group"><div class="max-w-xs space-y-2"><span class="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">Sedang Tren</span><h3 class="text-xl font-extrabold leading-tight">Perangkat Pintar Flagship</h3><p class="text-xs text-red-100">Layar jernih dan baterai tahan seharian.</p><span class="inline-block pt-2 text-xs font-bold text-amber-300 underline">Jelajahi Promo →</span></div><img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&amp;auto=format&amp;fit=crop&amp;q=80" alt="Smartphone" class="w-36 h-28 object-contain"></div></div></section>`);
      if (unref(products).length > 0) {
        _push(`<section class="w-full px-4 sm:px-6 lg:px-10"><div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6"><div class="flex items-center justify-between pb-4 mb-5 border-b border-gray-200"><div class="flex items-center gap-3"><div class="w-2.5 h-6 bg-[#2E5AAB] rounded-full"></div><h2 class="text-lg font-extrabold text-gray-900 tracking-tight uppercase">Produk Unggulan</h2></div>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "text-xs text-[#EC4899] hover:underline font-bold"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Lihat Semua →`);
            } else {
              return [
                createTextVNode("Lihat Semua →")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">`);
        if (unref(featuredHeroProduct)) {
          _push(`<div class="lg:col-span-4 border border-gray-200 rounded-lg p-6 flex flex-col justify-between hover:border-[#EC4899] transition cursor-pointer bg-white"><div><span class="bg-[#00a651] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase">Produk Unggulan</span><div class="w-full aspect-[4/3] bg-white rounded my-4 overflow-hidden flex items-center justify-center p-4"><img${ssrRenderAttr("src", unref(featuredHeroProduct).image_url?.startsWith("http") ? unref(featuredHeroProduct).image_url : `http://localhost:8080${unref(featuredHeroProduct).image_url}`)}${ssrRenderAttr("alt", unref(featuredHeroProduct).name)} class="w-full h-full object-contain"></div><div class="text-[10px] uppercase font-bold text-gray-400">${ssrInterpolate(unref(featuredHeroProduct).category?.name || "Kategori")}</div><h3 class="text-base font-bold text-gray-900 line-clamp-2 mt-1">${ssrInterpolate(unref(featuredHeroProduct).name)}</h3><p class="text-xs text-gray-500 mt-2 line-clamp-2">${ssrInterpolate(unref(featuredHeroProduct).description)}</p></div><div class="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between"><div><span class="text-base font-extrabold text-gray-900">${ssrInterpolate(unref(formatRupiah)(unref(featuredHeroProduct).discount_price > 0 ? unref(featuredHeroProduct).discount_price : unref(featuredHeroProduct).price))}</span>`);
          if (unref(featuredHeroProduct).discount_price > 0) {
            _push(`<span class="block text-xs text-gray-400 line-through">${ssrInterpolate(unref(formatRupiah)(unref(featuredHeroProduct).price))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><button class="bg-[#2E5AAB] text-white font-bold px-5 py-2.5 rounded-sm text-xs uppercase">+ Keranjang</button></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4"><!--[-->`);
        ssrRenderList(unref(products).slice(1, 5), (product) => {
          _push(ssrRenderComponent(_component_ProductCard, {
            key: product.id,
            product
          }, null, _parent));
        });
        _push(`<!--]--></div></div></div></section>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<section class="w-full px-4 sm:px-6 lg:px-10"><div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6"><div class="flex items-center justify-between pb-4 mb-5 border-b border-gray-200"><div class="flex items-center gap-3"><div class="w-2.5 h-6 bg-[#EC4899] rounded-full"></div><h2 class="text-lg font-extrabold text-gray-900 tracking-tight uppercase">Rekomendasi untuk Anda</h2></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "text-xs text-[#EC4899] hover:underline font-bold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Jelajahi Semua Katalog →`);
          } else {
            return [
              createTextVNode("Jelajahi Semua Katalog →")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(products).length > 0) {
        _push(`<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-4"><!--[-->`);
        ssrRenderList(unref(products), (product) => {
          _push(ssrRenderComponent(_component_ProductCard, {
            key: product.id,
            product
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section></main>`);
      _push(ssrRenderComponent(_component_TheFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-Vv6h9fom.js.map
