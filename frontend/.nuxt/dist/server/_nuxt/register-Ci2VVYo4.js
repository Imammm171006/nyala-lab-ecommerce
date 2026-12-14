import { _ as __nuxt_component_0 } from "./nuxt-link-D1cV7UDy.js";
import { defineComponent, ref, mergeProps, withCtx, createVNode, createTextVNode, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { u as useAuthStore } from "../server.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/hookable/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ufo/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/defu/dist/defu.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/unctx/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/h3/dist/index.mjs";
import "pinia";
import "vue-router";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/klona/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/cookie-es/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/destr/dist/index.mjs";
import "C:/Users/Asus/Downloads/ecommerce-fullstack-project/ecommerce/frontend/node_modules/ohash/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "register",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    const name = ref("");
    const email = ref("");
    const phone = ref("");
    const address = ref("");
    const password = ref("");
    const confirmPassword = ref("");
    const loading = ref(false);
    const errorMessage = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#1e3282] flex flex-col justify-between" }, _attrs))}><header class="bg-white py-4 shadow-sm"><div class="w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-1.5"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="text-2xl font-black text-[#233a95] tracking-tight lowercase"${_scopeId}> Nyala<span class="text-yellow-400"${_scopeId}>.lab</span></span><span class="text-lg font-medium text-gray-800 ml-3"${_scopeId}>Buat Akun</span>`);
          } else {
            return [
              createVNode("span", { class: "text-2xl font-black text-[#233a95] tracking-tight lowercase" }, [
                createTextVNode(" Nyala"),
                createVNode("span", { class: "text-yellow-400" }, ".lab")
              ]),
              createVNode("span", { class: "text-lg font-medium text-gray-800 ml-3" }, "Buat Akun")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "text-xs text-[#233a95] hover:underline font-semibold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Sudah punya akun? Masuk`);
          } else {
            return [
              createTextVNode("Sudah punya akun? Masuk")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></header><main class="max-w-6xl mx-auto px-4 py-10 flex-1 w-full flex items-center justify-center md:justify-between"><div class="hidden md:flex flex-col text-white max-w-md"><div class="text-4xl font-black tracking-tight mb-4 leading-tight drop-shadow-md"> Bergabung ke nyala.lab Sekarang! </div><p class="text-blue-100 text-sm leading-relaxed font-light"> Nikmati pengalaman belanja online yang praktis dengan ribuan produk elektronik, olahraga, dan fesyen, gratis pengiriman kilat, serta diskon mingguan eksklusif khusus member. </p></div><div class="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md border border-gray-100"><h2 class="text-xl font-extrabold text-gray-900 mb-5">Buat Akun Baru</h2>`);
      if (unref(errorMessage)) {
        _push(`<div class="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded">${ssrInterpolate(unref(errorMessage))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="space-y-3.5 text-xs"><div><label class="block text-gray-700 font-bold mb-1">Nama Panjang</label><input${ssrRenderAttr("value", unref(name))} type="text" required placeholder="contoh: Budi Santoso" class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"></div><div><label class="block text-gray-700 font-bold mb-1">Alamat Email</label><input${ssrRenderAttr("value", unref(email))} type="email" required placeholder="nama@contoh.com" class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"></div><div><label class="block text-gray-700 font-bold mb-1">No. Telepon</label><input${ssrRenderAttr("value", unref(phone))} type="text" placeholder="08xxxxxxxxxx" class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"></div><div><label class="block text-gray-700 font-bold mb-1">Alamat Pengiriman</label><input${ssrRenderAttr("value", unref(address))} type="text" placeholder="Kota / Alamat Pengiriman" class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"></div><div><label class="block text-gray-700 font-bold mb-1">Kata Sandi</label><input${ssrRenderAttr("value", unref(password))} type="password" required placeholder="Minimal 6 karakter" class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"></div><div><label class="block text-gray-700 font-bold mb-1">Konfirmasi Kata Sandi</label><input${ssrRenderAttr("value", unref(confirmPassword))} type="password" required placeholder="Masukkan ulang kata sandi" class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95] text-sm"></div><button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="w-full bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 py-3 rounded font-extrabold text-sm shadow-md transition disabled:opacity-50 tracking-wider uppercase mt-3">`);
      if (unref(loading)) {
        _push(`<span>Membuat akun...</span>`);
      } else {
        _push(`<span>BUAT AKUN</span>`);
      }
      _push(`</button></form><div class="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-500"> Sudah punya akun? `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "text-[#233a95] font-bold hover:underline ml-1"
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
      _push(`</div></div></main><footer class="bg-black/20 text-white/70 py-4 text-center text-xs border-t border-white/10"> Hak Cipta © 2026 nyala.lab. Seluruh Hak Dilindungi. </footer></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=register-Ci2VVYo4.js.map
