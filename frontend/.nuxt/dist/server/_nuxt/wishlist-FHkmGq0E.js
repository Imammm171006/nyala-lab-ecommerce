import { u as useWishlistStore, _ as _sfc_main$1, a as _sfc_main$2 } from "./TheFooter-CFXLPPPx.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-D1cV7UDy.js";
import { defineComponent, mergeProps, withCtx, createTextVNode, unref, createVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { a as useCartStore, u as useAuthStore, b as useToast } from "../server.mjs";
import { u as useFormat } from "./useFormat-Dh4jVfWy.js";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/hookable/dist/index.mjs";
import "pinia";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ufo/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/defu/dist/defu.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/unctx/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/klona/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/cookie-es/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/destr/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ohash/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "wishlist",
  __ssrInlineRender: true,
  setup(__props) {
    const wishlistStore = useWishlistStore();
    useCartStore();
    useAuthStore();
    const { formatRupiah } = useFormat();
    useToast();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TheHeader = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_TheFooter = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#f4f5f8] flex flex-col justify-between" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
      _push(`<main class="w-full px-4 sm:px-6 lg:px-10 py-8 flex-1"><nav class="flex items-center space-x-2 text-xs text-gray-500 mb-6">`);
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
      _push(`<span>/</span><span class="text-gray-900 font-medium">Daftar Keinginan</span></nav><div class="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4"><div><h1 class="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2"><span>Daftar Keinginan</span><span class="text-xs font-bold bg-[#233a95] text-white px-2.5 py-0.5 rounded-full">${ssrInterpolate(unref(wishlistStore).totalCount)} produk </span></h1><p class="text-xs text-gray-500 mt-1"> Pantau terus produk favorit Anda dan tambahkan ke keranjang belanja kapan saja. </p></div>`);
      if (unref(wishlistStore).items.length > 0) {
        _push(`<div class="flex items-center gap-3"><button class="text-xs text-gray-500 hover:text-red-600 font-semibold flex items-center gap-1.5 transition"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg><span>Kosongkan Daftar Keinginan</span></button>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 px-4 py-2 rounded text-xs font-bold transition shadow-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Lanjut Belanja `);
            } else {
              return [
                createTextVNode(" Lanjut Belanja ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(wishlistStore).items.length === 0) {
        _push(`<div class="bg-white rounded-lg p-12 sm:p-16 text-center shadow-sm border border-gray-200"><div class="w-20 h-20 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4"><svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg></div><h2 class="text-lg font-bold text-gray-800 mb-2">Daftar Keinginanmu Kosong</h2><p class="text-xs text-gray-500 mb-6 max-w-sm mx-auto"> Anda belum menyimpan produk apa pun ke daftar keinginan. Jelajahi toko kami dan ketuk ikon hati pada produk yang Anda sukai! </p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "inline-block bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 px-8 py-3 rounded font-black text-xs uppercase tracking-wider shadow-sm transition"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Menjelajahi Produk `);
            } else {
              return [
                createTextVNode(" Menjelajahi Produk ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="space-y-6"><div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"><div class="hidden md:grid bg-gray-50 p-4 border-b border-gray-200 grid-cols-12 text-xs font-bold uppercase tracking-wider text-gray-600 items-center"><div class="col-span-5">Produk</div><div class="col-span-2 text-center">Harga</div><div class="col-span-2 text-center">Status Stok</div><div class="col-span-3 text-right">Aksi</div></div><div class="divide-y divide-gray-100"><!--[-->`);
        ssrRenderList(unref(wishlistStore).items, (item) => {
          _push(`<div class="p-4 flex flex-col md:grid md:grid-cols-12 items-center text-xs gap-4 hover:bg-gray-50/50 transition"><div class="w-full md:col-span-5 flex items-center gap-4">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.id}`,
            class: "w-16 h-16 rounded border border-gray-200 bg-white p-1 flex-shrink-0 flex items-center justify-center group"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", item.image_url)}${ssrRenderAttr("alt", item.name)} class="w-full h-full object-contain group-hover:scale-105 transition-transform"${_scopeId}>`);
              } else {
                return [
                  createVNode("img", {
                    src: item.image_url,
                    alt: item.name,
                    class: "w-full h-full object-contain group-hover:scale-105 transition-transform",
                    onError: (e) => e.target.src = "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80"
                  }, null, 40, ["src", "alt", "onError"])
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<div><div class="text-[10px] text-gray-400 uppercase font-bold tracking-wider">${ssrInterpolate(item.category?.name || "Kategori")}</div>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.id}`,
            class: "font-bold text-gray-900 hover:text-[#233a95] transition line-clamp-1 text-sm"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<div class="flex items-center gap-1 text-[11px] text-gray-400 mt-0.5"><span class="text-[#fcbe00]">★</span><span>${ssrInterpolate(item.rating ? item.rating.toFixed(1) : "5.0")}</span><span>•</span><span>${ssrInterpolate(item.sold_count || 0)} terjual</span></div></div></div><div class="w-full md:col-span-2 text-left md:text-center"><div class="font-extrabold text-sm text-[#233a95]">${ssrInterpolate(unref(formatRupiah)(item.discount_price > 0 ? item.discount_price : item.price))}</div>`);
          if (item.discount_price > 0 && item.discount_price < item.price) {
            _push(`<div class="text-[11px] text-gray-400 line-through">${ssrInterpolate(unref(formatRupiah)(item.price))}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="w-full md:col-span-2 text-left md:text-center">`);
          if (item.stock > 0) {
            _push(`<span class="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Tersedia (${ssrInterpolate(item.stock)}) </span>`);
          } else {
            _push(`<span class="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded"><span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span> Stok Habis </span>`);
          }
          _push(`</div><div class="w-full md:col-span-3 flex items-center justify-end gap-3"><button${ssrIncludeBooleanAttr(item.stock <= 0) ? " disabled" : ""} class="bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 font-bold px-4 py-2 rounded text-xs uppercase tracking-wider transition shadow-sm disabled:opacity-50 flex items-center gap-1.5"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg><span>Tambah ke Keranjang</span></button><button class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition" title="Hapus dari daftar keinginan"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></div>`);
        });
        _push(`<!--]--></div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/wishlist.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=wishlist-FHkmGq0E.js.map
