import { _ as _sfc_main$1, a as _sfc_main$2 } from "./TheFooter-CFXLPPPx.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-D1cV7UDy.js";
import { defineComponent, mergeProps, withCtx, createTextVNode, unref, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { u as useAuthStore, a as useCartStore, b as useToast } from "../server.mjs";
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
  __name: "cart",
  __ssrInlineRender: true,
  setup(__props) {
    const authStore = useAuthStore();
    const cartStore = useCartStore();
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
      _push(`<span>/</span><span class="text-gray-900 font-medium">Keranjang Belanja</span></nav>`);
      if (!unref(authStore).isAuthenticated) {
        _push(`<div class="bg-white rounded-full p-12 text-center shadow-sm border border-gray-200"><svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg><h2 class="text-lg font-bold text-gray-800 mb-2">Anda Belum Masuk</h2><p class="text-xs text-gray-500 mb-6">Silakan masuk ke akun nyala.lab Anda untuk melihat produk di keranjang.</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          class: "bg-[#233a95] hover:bg-[#1a2b6b] text-white px-8 py-2.5 rounded font-bold text-xs uppercase tracking-wider transition shadow-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Masuk Sekarang `);
            } else {
              return [
                createTextVNode(" Masuk Sekarang ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else if (unref(cartStore).items.length === 0) {
        _push(`<div class="bg-white rounded-lg p-12 text-center shadow-sm border border-gray-200"><div class="w-20 h-20 rounded-full bg-blue-50 text-[#233a95] flex items-center justify-center mx-auto mb-4"><svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg></div><h2 class="text-lg font-bold text-gray-800 mb-2">Keranjang Belanja Anda Kosong</h2><p class="text-xs text-gray-500 mb-6">Jelajahi katalog pilihan kami dan temukan berbagai penawaran menarik!</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 px-8 py-2.5 rounded font-bold text-xs uppercase tracking-wider shadow-sm transition"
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
        _push(`<div class="space-y-6"><div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"><div class="bg-gray-50 p-4 border-b border-gray-200 grid grid-cols-12 text-xs font-bold uppercase tracking-wider text-gray-600 items-center"><div class="col-span-6">Produk</div><div class="col-span-2 text-center">Harga Satuan</div><div class="col-span-2 text-center">Jumlah</div><div class="col-span-1 text-center">Subtotal</div><div class="col-span-1 text-right">Aksi</div></div><div class="divide-y divide-gray-100"><!--[-->`);
        ssrRenderList(unref(cartStore).items, (item) => {
          _push(`<div class="p-4 grid grid-cols-12 items-center text-xs gap-3 hover:bg-gray-50/50 transition"><div class="col-span-6 flex items-center gap-4"><div class="w-16 h-16 rounded border border-gray-200 bg-white p-1 flex-shrink-0 flex items-center justify-center"><img${ssrRenderAttr("src", item.product.image_url)}${ssrRenderAttr("alt", item.product.name)} class="w-full h-full object-contain"></div><div><div class="text-[10px] text-gray-400 uppercase font-semibold">${ssrInterpolate(item.product.category?.name)}</div>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.product.id}`,
            class: "font-bold text-gray-800 hover:text-[#233a95] transition line-clamp-1 text-sm"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.product.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.product.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<span class="text-[11px] text-emerald-600 font-medium">Tersedia</span></div></div><div class="col-span-2 text-center font-semibold text-gray-800">${ssrInterpolate(unref(formatRupiah)(item.product.discount_price > 0 ? item.product.discount_price : item.product.price))}</div><div class="col-span-2 flex items-center justify-center"><div class="flex items-center border border-gray-300 rounded overflow-hidden"><button${ssrIncludeBooleanAttr(item.quantity <= 1) ? " disabled" : ""} class="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition disabled:opacity-40"> - </button><span class="w-10 text-center font-bold text-gray-800">${ssrInterpolate(item.quantity)}</span><button${ssrIncludeBooleanAttr(item.quantity >= item.product.stock) ? " disabled" : ""} class="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition disabled:opacity-40"> + </button></div></div><div class="col-span-1 text-center font-bold text-gray-900">${ssrInterpolate(unref(formatRupiah)((item.product.discount_price > 0 ? item.product.discount_price : item.product.price) * item.quantity))}</div><div class="col-span-1 text-right"><button class="text-gray-400 hover:text-red-600 transition p-1" title="Hapus Produk"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></div>`);
        });
        _push(`<!--]--></div></div><div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4"><div class="flex items-center gap-4 text-xs text-gray-600"><span>Total Produk: <strong class="text-gray-900 font-bold">${ssrInterpolate(unref(cartStore).totalCount)} item</strong></span><span>|</span>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "text-[#233a95] hover:underline font-bold"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` + Tambah Produk Lain `);
            } else {
              return [
                createTextVNode(" + Tambah Produk Lain ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div class="flex items-center gap-6"><div class="text-right"><span class="text-xs text-gray-500 block">Total Harga Keranjang:</span><span class="text-2xl font-black text-gray-900 block">${ssrInterpolate(unref(formatRupiah)(unref(cartStore).totalAmount))}</span></div><button class="bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 px-8 py-3 rounded-sm font-black text-xs uppercase tracking-wider shadow-md transition flex items-center gap-2"><span>LANJUT KE CHECKOUT</span><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg></button></div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cart.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=cart-6-6-ZnSf.js.map
