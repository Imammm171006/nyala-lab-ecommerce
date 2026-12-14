import { _ as __nuxt_component_0 } from './nuxt-link-D1cV7UDy.mjs';
import { defineComponent, ref, mergeProps, withCtx, createTextVNode, unref, openBlock, createBlock, createVNode, toDisplayString, watch, computed, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
import { u as useAuthStore, a as useCartStore, c as useApi, d as useRoute, b as useToast, f as useCookie } from './server.mjs';
import { defineStore } from 'pinia';
import { u as useFormat } from './useFormat-Dh4jVfWy.mjs';

const useWishlistStore = defineStore("wishlist", () => {
  const { showToast } = useToast();
  const cookieWishlist = useCookie("duka_wishlist", {
    default: () => [],
    maxAge: 60 * 60 * 24 * 30,
    // 30 days
    sameSite: "lax"
  });
  const items = ref(Array.isArray(cookieWishlist.value) ? [...cookieWishlist.value] : []);
  watch(
    items,
    (val) => {
      cookieWishlist.value = val;
    },
    { deep: true }
  );
  const totalCount = computed(() => items.value.length);
  const isInWishlist = (productId) => {
    return items.value.some((p) => p.id === productId);
  };
  const toggleWishlist = (product) => {
    const idx = items.value.findIndex((p) => p.id === product.id);
    if (idx > -1) {
      items.value.splice(idx, 1);
      showToast(`Dihapus dari Daftar Keinginan: ${product.name}`, "info", "Daftar Keinginan Diperbarui");
      return false;
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        discount_price: product.discount_price,
        stock: product.stock,
        image_url: product.image_url,
        rating: product.rating,
        sold_count: product.sold_count,
        category: product.category
      });
      showToast(`Ditambahkan ke Daftar Keinginan: ${product.name}`, "success", "Daftar Keinginan Diperbarui");
      return true;
    }
  };
  const addToWishlist = (product) => {
    if (!isInWishlist(product.id)) {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        discount_price: product.discount_price,
        stock: product.stock,
        image_url: product.image_url,
        rating: product.rating,
        sold_count: product.sold_count,
        category: product.category
      });
      showToast(`Ditambahkan ke Daftar Keinginan: ${product.name}`, "success", "Daftar Keinginan Diperbarui");
    }
  };
  const removeFromWishlist = (productId) => {
    const idx = items.value.findIndex((p) => p.id === productId);
    if (idx > -1) {
      const removed = items.value.splice(idx, 1)[0];
      showToast(`Dihapus dari Daftar Keinginan: ${removed.name}`, "info", "Daftar Keinginan Diperbarui");
    }
  };
  const clearWishlist = () => {
    items.value = [];
    showToast("Daftar keinginan berhasil dikosongkan", "info", "Daftar Keinginan Dikosongkan");
  };
  return {
    items,
    totalCount,
    isInWishlist,
    toggleWishlist,
    addToWishlist,
    removeFromWishlist,
    clearWishlist
  };
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "TheHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const authStore = useAuthStore();
    const cartStore = useCartStore();
    const wishlistStore = useWishlistStore();
    const { formatRupiah } = useFormat();
    useApi();
    const searchQuery = ref("");
    const selectedCategory = ref("");
    const categories = ref([]);
    useRoute();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "text-white sticky top-0 z-50 shadow-md" }, _attrs))}><div class="bg-[#1e3282] text-[12px] py-1.5 border-b border-white/10 font-normal"><div class="w-full px-4 sm:px-6 lg:px-10 flex flex-wrap justify-between items-center gap-2"><div class="flex items-center space-x-4 text-white/80"><div class="flex items-center gap-1 cursor-pointer hover:text-white transition"><span>Bahasa: <strong>Bahasa Indonesia</strong></span><svg class="w-3 h-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div><span class="text-white/20">|</span><div class="flex items-center gap-1 cursor-pointer hover:text-white transition"><span>Mata Uang: <strong>IDR (Rp)</strong></span><svg class="w-3 h-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div><span class="text-white/20">|</span><div class="flex items-center gap-1.5 hover:text-white transition"><svg class="w-3.5 h-3.5 text-[#2E5AAB]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg><span>Butuh Bantuan? <strong class="text-white">+62 1237 4568 89</strong></span></div></div><div class="flex items-center space-x-4 text-white/80">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Tentang Kami`);
          } else {
            return [
              createTextVNode("Tentang Kami")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="text-white/20">|</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/orders",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Lacak Orderan`);
          } else {
            return [
              createTextVNode("Lacak Orderan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="text-white/20">|</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Hubungi Kami`);
          } else {
            return [
              createTextVNode("Hubungi Kami")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="text-white/20">|</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`FAQ`);
          } else {
            return [
              createTextVNode("FAQ")
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(authStore).isAdmin) {
        _push(`<!--[--><span class="text-white/20">|</span>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin",
          class: "bg-[#2E5AAB] text-gray-950 font-bold px-2 py-0.5 rounded text-[11px] hover:bg-yellow-400 transition flex items-center gap-1"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"${_scopeId}></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"${_scopeId}></path></svg> Admin Panel `);
            } else {
              return [
                (openBlock(), createBlock("svg", {
                  class: "w-3 h-3",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  }),
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  })
                ])),
                createTextVNode(" Admin Panel ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div><div class="bg-[#EC4899] py-4"><div class="w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-6">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-1.5 flex-shrink-0 group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans lowercase"${_scopeId}> Nyala<span class="text-yellow-400"${_scopeId}>.lab</span></span><div class="w-2 h-2 rounded-full bg-[#2E5AAB] mb-3"${_scopeId}></div>`);
          } else {
            return [
              createVNode("span", { class: "text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans lowercase" }, [
                createTextVNode(" Nyala"),
                createVNode("span", { class: "text-yellow-400" }, ".lab")
              ]),
              createVNode("div", { class: "w-2 h-2 rounded-full bg-[#2E5AAB] mb-3" })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex-1 max-w-3xl xl:max-w-4xl hidden md:block"><form class="bg-white rounded overflow-hidden flex items-center shadow-sm"><div class="relative flex-shrink-0"><select class="bg-transparent text-gray-700 text-xs py-2.5 pl-3 pr-7 font-medium border-r border-gray-200 focus:outline-none cursor-pointer appearance-none"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), "") : ssrLooseEqual(unref(selectedCategory), "")) ? " selected" : ""}>Semua Kategori</option><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<option${ssrRenderAttr("value", cat.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), cat.id) : ssrLooseEqual(unref(selectedCategory), cat.id)) ? " selected" : ""}>${ssrInterpolate(cat.name)}</option>`);
      });
      _push(`<!--]--></select><div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500"><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div></div><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Aku mau belanja..." class="flex-1 px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none"><button type="submit" class="bg-[#2E5AAB] hover:bg-[#e0a800] text-gray-950 px-5 py-2.5 transition flex items-center justify-center font-bold" title="Cari"><svg class="w-4 h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button></form></div><div class="flex items-center space-x-6 text-white flex-shrink-0"><div class="relative group cursor-pointer py-1"><div class="flex items-center gap-2.5 hover:opacity-90 transition"><div class="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/90"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></div><div class="text-left leading-tight hidden lg:block"><span class="text-[11px] text-white/70 block">${ssrInterpolate(unref(authStore).isAuthenticated ? "Halo," : "Masuk")}</span><span class="text-xs font-bold text-white block max-w-[100px] truncate">${ssrInterpolate(unref(authStore).isAuthenticated ? (_a = unref(authStore).user) == null ? void 0 : _a.name : "Akun Saya")}</span></div></div><div class="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-xl py-2 hidden group-hover:block z-50 text-xs border border-gray-100">`);
      if (unref(authStore).isAuthenticated) {
        _push(`<!--[--><div class="px-4 py-2 border-b border-gray-100 text-gray-500"> Masuk sebagai <br><strong class="text-gray-900 font-semibold">${ssrInterpolate((_b = unref(authStore).user) == null ? void 0 : _b.email)}</strong></div>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/orders",
          class: "block px-4 py-2 hover:bg-gray-50 hover:text-[#EC4899] font-medium transition"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Pesanan &amp; Lacak Pengiriman `);
            } else {
              return [
                createTextVNode(" Pesanan & Lacak Pengiriman ")
              ];
            }
          }),
          _: 1
        }, _parent));
        if (unref(authStore).isAdmin) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/admin",
            class: "block px-4 py-2 hover:bg-gray-50 hover:text-[#EC4899] font-medium transition text-blue-600"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Panel Kontrol Admin `);
              } else {
                return [
                  createTextVNode(" Panel Kontrol Admin ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<button class="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 font-semibold transition"> Keluar </button><!--]-->`);
      } else {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          class: "block px-4 py-2 hover:bg-gray-50 hover:text-[#EC4899] font-semibold transition"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Masuk `);
            } else {
              return [
                createTextVNode(" Masuk ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/register",
          class: "block px-4 py-2 hover:bg-gray-50 hover:text-[#EC4899] font-medium transition"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Buat akun `);
            } else {
              return [
                createTextVNode(" Buat akun ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      }
      _push(`</div></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/wishlist",
        class: "flex items-center gap-2.5 hover:opacity-90 transition group cursor-pointer",
        title: "Daftar Keinginan"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="relative"${_scopeId}><svg class="w-6 h-6 text-white group-hover:text-[#2E5AAB] transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"${_scopeId}></path></svg><span class="absolute -top-1.5 -right-2 bg-[#2E5AAB] text-gray-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center"${_scopeId}>${ssrInterpolate(unref(wishlistStore).totalCount)}</span></div><div class="text-left leading-tight hidden xl:block"${_scopeId}><span class="text-[11px] text-white/70 block"${_scopeId}>Favorit</span><span class="text-xs font-bold text-white block"${_scopeId}>Daftar Keinginan</span></div>`);
          } else {
            return [
              createVNode("div", { class: "relative" }, [
                (openBlock(), createBlock("svg", {
                  class: "w-6 h-6 text-white group-hover:text-[#2E5AAB] transition",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  })
                ])),
                createVNode("span", { class: "absolute -top-1.5 -right-2 bg-[#2E5AAB] text-gray-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center" }, toDisplayString(unref(wishlistStore).totalCount), 1)
              ]),
              createVNode("div", { class: "text-left leading-tight hidden xl:block" }, [
                createVNode("span", { class: "text-[11px] text-white/70 block" }, "Favorit"),
                createVNode("span", { class: "text-xs font-bold text-white block" }, "Daftar Keinginan")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        class: "flex items-center gap-2.5 hover:opacity-90 transition group cursor-pointer",
        title: "Lihat Keranjang"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="relative"${_scopeId}><svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"${_scopeId}></path></svg><span class="absolute -top-1.5 -right-2 bg-[#2E5AAB] text-gray-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center"${_scopeId}>${ssrInterpolate(unref(cartStore).totalCount)}</span></div><div class="text-left leading-tight hidden lg:block"${_scopeId}><span class="text-[11px] text-white/70 block"${_scopeId}>Keranjang:</span><span class="text-xs font-bold text-[#2E5AAB] block"${_scopeId}>${ssrInterpolate(unref(formatRupiah)(unref(cartStore).totalPrice))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "relative" }, [
                (openBlock(), createBlock("svg", {
                  class: "w-6 h-6 text-white",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  })
                ])),
                createVNode("span", { class: "absolute -top-1.5 -right-2 bg-[#2E5AAB] text-gray-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center" }, toDisplayString(unref(cartStore).totalCount), 1)
              ]),
              createVNode("div", { class: "text-left leading-tight hidden lg:block" }, [
                createVNode("span", { class: "text-[11px] text-white/70 block" }, "Keranjang:"),
                createVNode("span", { class: "text-xs font-bold text-[#2E5AAB] block" }, toDisplayString(unref(formatRupiah)(unref(cartStore).totalPrice)), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><div class="bg-[#1d317e] border-t border-white/10 text-xs font-medium"><div class="w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between"><div class="relative group"><button class="bg-[#172554] text-white font-bold py-3 px-5 flex items-center gap-3 hover:bg-[#152048] transition"><svg class="w-4 h-4 text-[#2E5AAB]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16"></path></svg><span class="tracking-wider uppercase font-bold text-[11px]">PILIH KATEGORI</span><svg class="w-3.5 h-3.5 opacity-70 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button><div class="absolute left-0 top-full w-60 bg-white text-gray-800 shadow-xl border border-gray-100 hidden group-hover:block z-50 py-1"><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: cat.id,
          to: `/products?category_id=${cat.id}`,
          class: "px-4 py-2 hover:bg-blue-50 hover:text-[#EC4899] flex items-center justify-between transition border-b border-gray-50 last:border-none"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span${_scopeId}>${ssrInterpolate(cat.name)}</span><svg class="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"${_scopeId}></path></svg>`);
            } else {
              return [
                createVNode("span", null, toDisplayString(cat.name), 1),
                (openBlock(), createBlock("svg", {
                  class: "w-3 h-3 text-gray-400",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M9 5l7 7-7 7"
                  })
                ]))
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]-->`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "px-4 py-2.5 bg-gray-50 text-[#EC4899] font-bold block text-center hover:bg-gray-100 transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Lihat Semua Kategori \u2192 `);
          } else {
            return [
              createTextVNode(" Lihat Semua Kategori \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><nav class="hidden md:flex items-center space-x-6 text-white/90 uppercase text-[11px] font-bold tracking-wider">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-[#2E5AAB] transition py-3 flex items-center gap-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>BERANDA</span><svg class="w-2.5 h-2.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"${_scopeId}></path></svg>`);
          } else {
            return [
              createVNode("span", null, "BERANDA"),
              (openBlock(), createBlock("svg", {
                class: "w-2.5 h-2.5 opacity-60",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M19 9l-7 7-7-7"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-[#2E5AAB] transition py-3 text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`TENTANG KAMI`);
          } else {
            return [
              createTextVNode("TENTANG KAMI")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-white transition py-3 flex items-center gap-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>BELANJA</span><svg class="w-2.5 h-2.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"${_scopeId}></path></svg>`);
          } else {
            return [
              createVNode("span", null, "BELANJA"),
              (openBlock(), createBlock("svg", {
                class: "w-2.5 h-2.5 opacity-60",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M19 9l-7 7-7-7"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products?flash_sale=true",
        class: "hover:text-[#2E5AAB] transition py-3 text-amber-300"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`PROMO HARI INI `);
          } else {
            return [
              createTextVNode("PROMO HARI INI ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/orders",
        class: "hover:text-[#2E5AAB] transition py-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`PESANAN SAYA`);
          } else {
            return [
              createTextVNode("PESANAN SAYA")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</nav><div class="text-[11px] text-white/80 hidden lg:flex items-center gap-1.5"><svg class="w-3.5 h-3.5 text-[#2E5AAB]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg><span>Minimal Belanja <strong class="text-white">Rp 50.000</strong> Gratis Ongkir</span></div></div></div></header>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TheHeader.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "TheFooter",
  __ssrInlineRender: true,
  setup(__props) {
    useToast();
    const newsletterEmail = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "mt-16" }, _attrs))}><div class="bg-[#2a2e39] text-white py-10 border-b border-gray-700"><div class="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"><div class="md:col-span-3"><h4 class="font-bold text-sm uppercase tracking-wider mb-1.5 text-white">Ikuti Kami</h4><p class="text-xs text-gray-400 mb-3">Kami mempermudah penggabungan, pemasaran, dan pelacakan situs web media sosial Anda.</p><div class="flex items-center space-x-2"><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded bg-[#3b5998] flex items-center justify-center hover:opacity-90 transition" title="Facebook"><svg class="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg></a><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded bg-[#1da1f2] flex items-center justify-center hover:opacity-90 transition" title="Twitter"><svg class="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z"></path></svg></a><a href="https://youtube.com" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded bg-[#cd201f] flex items-center justify-center hover:opacity-90 transition" title="YouTube"><svg class="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg></a><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded bg-[#0077b5] flex items-center justify-center hover:opacity-90 transition" title="LinkedIn"><svg class="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg></a></div></div><div class="md:col-span-5"><h4 class="font-bold text-sm uppercase tracking-wider mb-1.5 text-white">Daftar Buletin</h4><p class="text-xs text-gray-400 mb-3">Bergabunglah dengan 60.000+ pelanggan dan dapatkan kupon diskon baru setiap hari Sabtu.</p><form class="flex items-center"><input${ssrRenderAttr("value", unref(newsletterEmail))} type="email" placeholder="Masukkan email kamu disini......" required class="flex-1 px-4 py-2.5 text-xs text-gray-800 rounded-l focus:outline-none bg-white placeholder-gray-400"><button type="submit" class="bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 font-bold px-5 py-2.5 text-xs uppercase tracking-wider rounded-r transition"> BERLANGGANAN </button></form></div><div class="md:col-span-4"><h4 class="font-bold text-sm uppercase tracking-wider mb-1.5 text-white">Unduh Aplikasi</h4><p class="text-xs text-gray-400 mb-3">Aplikasi nyala.lab kini tersedia di App Store &amp; Google Play. Dapatkan sekarang.</p><div class="flex items-center gap-3"><a href="#" class="flex items-center gap-2 bg-[#1f2229] border border-gray-600 hover:border-gray-400 px-3 py-1.5 rounded transition text-left"><svg class="w-5 h-5 fill-white" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.74c.6-.74 1.04-1.77.93-2.74-.9.04-1.99.6-2.63 1.34-.57.65-1.07 1.7-1.01 2.7.99.08 2.05-.51 2.71-1.3"></path></svg><div><span class="block text-[8px] text-gray-400 uppercase leading-none">Unduh di</span><span class="block text-xs font-bold text-white leading-tight">App Store</span></div></a><a href="#" class="flex items-center gap-2 bg-[#1f2229] border border-gray-600 hover:border-gray-400 px-3 py-1.5 rounded transition text-left"><svg class="w-5 h-5 fill-white" viewBox="0 0 24 24"><path d="M3.609 1.814L13.793 12 3.61 22.186c-.36-.35-.61-.88-.61-1.54V3.354c0-.66.25-1.19.61-1.54zm11.24 9.13l2.42 2.42-12.83 7.42 10.41-9.84zm0 2.112l-10.41-9.84 12.83 7.42-2.42 2.42zm1.61-1.056l3.86 2.23c.92.53.92 1.41 0 1.94l-3.86 2.23-2.14-2.14 2.14-2.26z"></path></svg><div><span class="block text-[8px] text-gray-400 uppercase leading-none">Dapatkan di</span><span class="block text-xs font-bold text-white leading-tight">Google Play</span></div></a></div></div></div></div><div class="bg-[#212529] text-gray-400 text-xs py-14"><div class="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-2 md:grid-cols-5 gap-8"><div><h4 class="font-bold text-white uppercase text-xs tracking-wider mb-4 border-b border-gray-700 pb-2">Layanan Pelanggan</h4><ul class="space-y-2.5"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Pelanggan Baru`);
          } else {
            return [
              createTextVNode("Pelanggan Baru")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Cara Menggunakan Akun`);
          } else {
            return [
              createTextVNode("Cara Menggunakan Akun")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Cara Memesan`);
          } else {
            return [
              createTextVNode("Cara Memesan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Metode Pembayaran`);
          } else {
            return [
              createTextVNode("Metode Pembayaran")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Pengiriman &amp; Pengantaran`);
          } else {
            return [
              createTextVNode("Pengiriman & Pengantaran")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Kendala Pesanan`);
          } else {
            return [
              createTextVNode("Kendala Pesanan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="font-bold text-white uppercase text-xs tracking-wider mb-4 border-b border-gray-700 pb-2">Pusat Layanan</h4><ul class="space-y-2.5"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Pusat Bantuan`);
          } else {
            return [
              createTextVNode("Pusat Bantuan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Hubungi Kami`);
          } else {
            return [
              createTextVNode("Hubungi Kami")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Laporkan Penyalahgunaan`);
          } else {
            return [
              createTextVNode("Laporkan Penyalahgunaan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Ajukan Komplain`);
          } else {
            return [
              createTextVNode("Ajukan Komplain")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Kebijakan &amp; Aturan`);
          } else {
            return [
              createTextVNode("Kebijakan & Aturan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="font-bold text-white uppercase text-xs tracking-wider mb-4 border-b border-gray-700 pb-2">Akun Saya</h4><ul class="space-y-2.5"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Dukungan Produk`);
          } else {
            return [
              createTextVNode("Dukungan Produk")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/checkout",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Pembayaran`);
          } else {
            return [
              createTextVNode("Pembayaran")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Keranjang Belanja`);
          } else {
            return [
              createTextVNode("Keranjang Belanja")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/wishlist",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Daftar Keinginan`);
          } else {
            return [
              createTextVNode("Daftar Keinginan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Syarat &amp; Ketentuan`);
          } else {
            return [
              createTextVNode("Syarat & Ketentuan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Tukar Voucher`);
          } else {
            return [
              createTextVNode("Tukar Voucher")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="font-bold text-white uppercase text-xs tracking-wider mb-4 border-b border-gray-700 pb-2">Tautan Cepat</h4><ul class="space-y-2.5"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Lokasi Toko`);
          } else {
            return [
              createTextVNode("Lokasi Toko")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Akun Saya`);
          } else {
            return [
              createTextVNode("Akun Saya")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/orders",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Lacak Pesanan`);
          } else {
            return [
              createTextVNode("Lacak Pesanan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Tanya Jawab (FAQ)`);
          } else {
            return [
              createTextVNode("Tanya Jawab (FAQ)")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "hover:text-[#fcbe00] font-semibold transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Portal Administrator`);
          } else {
            return [
              createTextVNode("Portal Administrator")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div class="col-span-2 md:col-span-1"><h4 class="font-bold text-white uppercase text-xs tracking-wider mb-4 border-b border-gray-700 pb-2">Tentang Toko</h4><p class="text-[11px] leading-relaxed mb-4 text-gray-400"> Pernyataan misi kami adalah memberikan pengalaman pelanggan terbaik yang ada di industri Barang Elektronik &amp; Konsumen, tanpa pengecualian. </p><div class="flex items-center gap-3 p-3 bg-[#1a1d22] rounded-lg border border-gray-800 mb-3"><div class="w-10 h-10 rounded-full bg-[#fcbe00] text-gray-950 flex items-center justify-center font-bold flex-shrink-0"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg></div><div><span class="block text-[10px] text-gray-400">Ada Pertanyaan? Hubungi Kami 24/7</span><strong class="block text-white text-xs font-extrabold tracking-wide">+62 1237 4568 89</strong></div></div><p class="text-[10px] text-gray-400">Alamat: Jalan Arteri, Pondok Indah, Jakarta Selatan, Indonesia</p></div></div></div><div class="bg-[#1a1d20] text-gray-500 text-[11px] py-6 border-t border-gray-800"><div class="w-full px-4 sm:px-6 lg:px-10 flex flex-col items-center space-y-4"><div class="flex flex-wrap justify-center gap-x-3 gap-y-1 text-gray-400">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Belanja Online`);
          } else {
            return [
              createTextVNode("Belanja Online")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products?flash_sale=true",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Promo`);
          } else {
            return [
              createTextVNode("Promo")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/orders",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Pesanan Saya`);
          } else {
            return [
              createTextVNode("Pesanan Saya")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Bantuan`);
          } else {
            return [
              createTextVNode("Bantuan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Layanan Pelanggan`);
          } else {
            return [
              createTextVNode("Layanan Pelanggan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Dukungan`);
          } else {
            return [
              createTextVNode("Dukungan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Terpopuler`);
          } else {
            return [
              createTextVNode("Terpopuler")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Produk Terbaru`);
          } else {
            return [
              createTextVNode("Produk Terbaru")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Produk Spesial`);
          } else {
            return [
              createTextVNode("Produk Spesial")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-white transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Produsen`);
          } else {
            return [
              createTextVNode("Produsen")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex items-center gap-3"><span class="px-2 py-1 rounded text-[10px] font-black text-[#00AED6] flex flex-col items-center justify-center gap-1 min-w-[52px]"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" fill="#00AED6"></rect><path d="M6.5 9.5C6.5 8.12 7.62 7 9 7h5.5c.83 0 1.5.67 1.5 1.5v.5H9.5c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1H16v.5c0 .83-.67 1.5-1.5 1.5H9c-1.38 0-2.5-1.12-2.5-2.5v-5z" fill="#FFFFFF"></path><rect x="11" y="10.2" width="6.5" height="3.6" rx="1.2" fill="#FFFFFF"></rect><circle cx="13" cy="12" r="0.9" fill="#00AED6"></circle></svg><span>GoPay</span></span><span class="px-2 py-1 rounded text-[10px] font-black text-[#118EEA] flex flex-col items-center justify-center gap-1 min-w-[52px]"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" fill="#118EEA"></rect><circle cx="12" cy="12" r="6.8" fill="#FFFFFF"></circle><path d="M7.2 11.2c2.2-1.4 4.8-1.4 7.2 0 1 .6 1.8.6 2.4.2v2.2c-.8.5-1.7.5-2.6-.1-2.2-1.3-4.6-1.3-7 0v-2.3z" fill="#118EEA"></path></svg><span>DANA</span></span><span class="px-2 py-1 rounded text-[10px] font-black text-[#9D7BFF] flex flex-col items-center justify-center gap-1 min-w-[52px]"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" fill="#4C3494"></rect><circle cx="12" cy="12" r="5.5" stroke="#FFFFFF" stroke-width="2.5"></circle></svg><span>OVO</span></span><span class="px-2 py-1 rounded text-[10px] font-black text-[#E82529] flex flex-col items-center justify-center gap-1 min-w-[52px]"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" fill="#E82529"></rect><text x="12" y="10.8" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="6.2" fill="#FFFFFF">Link</text><text x="12" y="17.5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="6.5" font-style="italic" fill="#FFFFFF">Aja!</text></svg><span>LinkAja</span></span></div><p class="text-center text-gray-400"> Hak Cipta \xA9 <strong class="text-[#fcbe00]">nyala.lab</strong>. Seluruh Hak Dilindungi. Dibangun dengan Golang Gin &amp; Nuxt 3. </p></div></div></footer>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TheFooter.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main$1 as _, _sfc_main as a, useWishlistStore as u };
//# sourceMappingURL=TheFooter-CFXLPPPx.mjs.map
