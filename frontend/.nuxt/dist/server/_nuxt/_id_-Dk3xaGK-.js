import { u as useWishlistStore, _ as _sfc_main$1, a as _sfc_main$2 } from "./TheFooter-CFXLPPPx.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-D1cV7UDy.js";
import { defineComponent, computed, ref, mergeProps, withCtx, createTextVNode, unref, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { d as useRoute, c as useApi, a as useCartStore, u as useAuthStore, b as useToast } from "../server.mjs";
import { u as useFormat } from "./useFormat-Dh4jVfWy.js";
import "pinia";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ufo/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/defu/dist/defu.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/hookable/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/unctx/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/klona/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/cookie-es/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/destr/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ohash/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    useRoute();
    useApi();
    const { formatRupiah, calcDiscountPercent } = useFormat();
    useCartStore();
    useAuthStore();
    const wishlistStore = useWishlistStore();
    useToast();
    const isWishlisted = computed(() => {
      return product.value ? wishlistStore.isInWishlist(product.value.id) : false;
    });
    const product = ref(null);
    const quantity = ref(1);
    const activeTab = ref("desc");
    const selectedImage = ref("");
    const galleryImages = computed(() => {
      if (!product.value) return [];
      return [
        product.value.image_url,
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80"
      ];
    });
    const discountPercent = computed(() => {
      if (!product.value) return 0;
      return calcDiscountPercent(product.value.price, product.value.discount_price);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TheHeader = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_TheFooter = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#f4f5f8] flex flex-col justify-between" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
      _push(`<main class="w-full px-4 sm:px-6 lg:px-10 py-6 flex-1 w-full"><nav class="flex items-center space-x-2 text-xs text-gray-500 mb-6">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-[#233a95]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Beranda`);
          } else {
            return [
              createTextVNode("Beranda")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-[#233a95]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Katalog`);
          } else {
            return [
              createTextVNode("Katalog")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/products?category_id=${unref(product)?.category_id}`,
        class: "hover:text-[#233a95]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(product)?.category?.name || "Kategori")}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(product)?.category?.name || "Kategori"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span><span class="text-gray-900 font-medium truncate max-w-xs">${ssrInterpolate(unref(product)?.name)}</span></nav>`);
      if (unref(product)) {
        _push(`<div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 md:p-8"><div class="grid grid-cols-1 lg:grid-cols-12 gap-8"><div class="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4"><div class="flex sm:flex-col gap-3 flex-shrink-0"><!--[-->`);
        ssrRenderList(unref(galleryImages), (img, idx) => {
          _push(`<button class="${ssrRenderClass([
            "w-20 h-20 rounded border-2 p-1 bg-gray-50 overflow-hidden transition flex items-center justify-center",
            unref(selectedImage) === img ? "border-[#fcbe00] shadow-sm" : "border-gray-200 hover:border-gray-300 opacity-70"
          ])}"><img${ssrRenderAttr("src", img)}${ssrRenderAttr("alt", unref(product).name)} class="w-full h-full object-contain"></button>`);
        });
        _push(`<!--]--></div><div class="flex-1 border border-gray-200 rounded-lg p-6 bg-white flex items-center justify-center relative group min-h-[360px] sm:min-h-[460px]">`);
        if (unref(discountPercent) > 0) {
          _push(`<span class="absolute top-4 left-4 bg-[#00a651] text-white text-xs font-bold px-2 py-0.5 rounded-sm"> -${ssrInterpolate(unref(discountPercent))}% </span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<img${ssrRenderAttr("src", unref(selectedImage) || unref(product).image_url)}${ssrRenderAttr("alt", unref(product).name)} class="max-h-[400px] w-auto max-w-full object-contain group-hover:scale-105 transition-transform duration-300"></div></div><div class="lg:col-span-6 flex flex-col justify-between"><div class="space-y-4"><h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">${ssrInterpolate(unref(product).name)}</h1><div class="flex items-center gap-3 text-xs text-gray-500"><div class="flex text-[#fcbe00]"><!--[-->`);
        ssrRenderList(5, (i) => {
          _push(`<svg class="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
        });
        _push(`<!--]--></div><span>|</span><span class="font-medium text-gray-700">(${ssrInterpolate((unref(product).sold_count || 1) * 2)} ulasan)</span><span>|</span><a href="#reviews" class="text-[#233a95] hover:underline font-semibold">Tulis ulasan Anda</a></div><div class="flex items-baseline gap-3 pt-2"><span class="text-3xl font-black text-gray-900">${ssrInterpolate(unref(formatRupiah)(unref(product).discount_price > 0 ? unref(product).discount_price : unref(product).price))}</span>`);
        if (unref(product).discount_price > 0 && unref(product).price > unref(product).discount_price) {
          _push(`<span class="text-base text-gray-400 line-through">${ssrInterpolate(unref(formatRupiah)(unref(product).price))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="py-3 border-y border-gray-100 text-xs text-gray-600 space-y-2"><p class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-gray-400"></span><span>Material Berkualitas Tinggi &amp; Desain Ergonomis.</span></p><p class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-gray-400"></span><span>Produk 100% Asli Terverifikasi dengan Garansi Resmi.</span></p><p class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-gray-400"></span><span>Pengiriman Cepat dan Aman ke Seluruh Indonesia dengan Pelacakan Real-Time.</span></p><p class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-gray-400"></span><span>Garansi Uang Kembali 30 Hari jika tidak sesuai atau rusak.</span></p></div><div class="text-xs"><span class="text-gray-500 font-medium">Ketersediaan: </span>`);
        if (unref(product).stock > 0) {
          _push(`<span class="text-[#00a651] font-bold">Tersedia (${ssrInterpolate(unref(product).stock)} stok tersisa)</span>`);
        } else {
          _push(`<span class="text-red-600 font-bold">Stok Habis</span>`);
        }
        _push(`</div><div class="flex flex-wrap items-center gap-4 pt-3"><div class="flex items-center border border-gray-300 rounded overflow-hidden"><button class="px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition"> - </button><input${ssrRenderAttr("value", unref(quantity))} type="number" min="1"${ssrRenderAttr("max", unref(product).stock)} class="w-14 text-center py-2.5 text-xs font-bold text-gray-800 focus:outline-none"><button class="px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition"> + </button></div><button${ssrIncludeBooleanAttr(unref(product).stock <= 0) ? " disabled" : ""} class="bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 font-black px-8 py-3 rounded-sm text-xs uppercase tracking-wider transition shadow-md disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg><span>TAMBAH KE KERANJANG</span></button></div><div class="flex items-center gap-6 pt-3 text-xs text-gray-500 font-medium"><button class="${ssrRenderClass([unref(isWishlisted) ? "text-red-500 font-bold" : "hover:text-[#233a95]", "flex items-center gap-1.5 transition"])}"><svg class="${ssrRenderClass([unref(isWishlisted) ? "fill-red-500 text-red-500" : "fill-none stroke-current", "w-4 h-4 transition-transform duration-200 active:scale-125"])}" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg><span>${ssrInterpolate(unref(isWishlisted) ? "Di Daftar Keinginan" : "Tambah ke Daftar Keinginan")}</span></button><span>|</span><button class="flex items-center gap-1.5 hover:text-[#233a95] transition"><svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg><span>Bandingkan</span></button><span>|</span><button class="flex items-center gap-1.5 hover:text-[#233a95] transition"><svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg><span>Bagikan</span></button></div><div class="pt-4 border-t border-gray-100 text-xs text-gray-500 space-y-1"><div><span class="font-bold text-gray-700">SKU: </span><span>DK-${ssrInterpolate(unref(product).id * 1e3 + 42)}</span></div><div><span class="font-bold text-gray-700">Kategori: </span><span class="text-[#233a95] font-medium">${ssrInterpolate(unref(product).category?.name || "Kategori")}</span></div><div><span class="font-bold text-gray-700">Tag: </span><span>Populer, Tren, Resmi, ${ssrInterpolate(unref(product).slug)}</span></div></div></div></div></div><div class="mt-12 pt-8 border-t border-gray-200"><div class="flex items-center space-x-8 border-b border-gray-200 text-sm font-bold uppercase tracking-wider mb-6"><button class="${ssrRenderClass([
          "pb-3 border-b-2 transition",
          unref(activeTab) === "desc" ? "border-[#233a95] text-[#233a95]" : "border-transparent text-gray-400 hover:text-gray-700"
        ])}"> Deskripsi </button><button class="${ssrRenderClass([
          "pb-3 border-b-2 transition",
          unref(activeTab) === "info" ? "border-[#233a95] text-[#233a95]" : "border-transparent text-gray-400 hover:text-gray-700"
        ])}"> Informasi Tambahan </button><button class="${ssrRenderClass([
          "pb-3 border-b-2 transition",
          unref(activeTab) === "reviews" ? "border-[#233a95] text-[#233a95]" : "border-transparent text-gray-400 hover:text-gray-700"
        ])}"> Ulasan (${ssrInterpolate((unref(product).sold_count || 1) * 2)}) </button></div><div class="text-xs text-gray-600 leading-relaxed w-full max-w-5xl">`);
        if (unref(activeTab) === "desc") {
          _push(`<div class="space-y-4"><p class="text-sm text-gray-700 font-medium">${ssrInterpolate(unref(product).description || "Dirancang dan diproduksi oleh produsen terkemuka. Dibuat untuk performa luar biasa, daya tahan tinggi, dan kenyamanan pemakaian sehari-hari.")}</p><p> Setiap komponen dibuat dengan standar ketat dan melalui pengujian menyeluruh untuk menjamin keandalan optimal. Baik untuk kebutuhan profesional, pembelajaran, maupun penggunaan pribadi, produk ini menjadi standar kualitas di kelasnya. </p></div>`);
        } else if (unref(activeTab) === "info") {
          _push(`<div class="space-y-3"><table class="w-full max-w-lg border-collapse text-xs"><tbody><tr class="border-b border-gray-100"><td class="py-2 font-bold text-gray-700 w-40">Berat</td><td class="py-2 text-gray-600">0.85 kg</td></tr><tr class="border-b border-gray-100"><td class="py-2 font-bold text-gray-700">Dimensi</td><td class="py-2 text-gray-600">30 x 20 x 10 cm</td></tr><tr class="border-b border-gray-100"><td class="py-2 font-bold text-gray-700">Kategori</td><td class="py-2 text-gray-600">${ssrInterpolate(unref(product).category?.name)}</td></tr><tr class="border-b border-gray-100"><td class="py-2 font-bold text-gray-700">Garansi</td><td class="py-2 text-gray-600">Garansi Resmi Produsen 1 Tahun</td></tr></tbody></table></div>`);
        } else if (unref(activeTab) === "reviews") {
          _push(`<div class="space-y-4"><div class="bg-gray-50 p-4 rounded-lg border border-gray-100 space-y-2"><div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-8 h-8 rounded-full bg-[#233a95] text-white flex items-center justify-center font-bold text-xs"> B </div><div><strong class="text-gray-900 block">Budi Santoso</strong><span class="text-[10px] text-gray-400">Pembeli Terverifikasi • 2 hari lalu</span></div></div><div class="flex text-[#fcbe00]"><!--[-->`);
          ssrRenderList(5, (i) => {
            _push(`<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
          });
          _push(`<!--]--></div></div><p class="text-xs text-gray-600"> Produk sangat berkualitas, pengemasan rapi dan pengiriman super cepat! Sangat puas belanja di nyala.lab </p></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</main>`);
      _push(ssrRenderComponent(_component_TheFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=_id_-Dk3xaGK-.js.map
