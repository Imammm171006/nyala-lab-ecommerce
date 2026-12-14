import { _ as _sfc_main$1, a as _sfc_main$2 } from "./TheFooter-CFXLPPPx.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-D1cV7UDy.js";
import { defineComponent, ref, computed, watch, mergeProps, withCtx, createTextVNode, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseEqual } from "vue/server-renderer";
import { u as useAuthStore, a as useCartStore, c as useApi, b as useToast } from "../server.mjs";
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
  __name: "checkout",
  __ssrInlineRender: true,
  setup(__props) {
    const authStore = useAuthStore();
    const cartStore = useCartStore();
    useApi();
    const { formatRupiah } = useFormat();
    useToast();
    const customerName = ref("");
    const customerPhone = ref("");
    const shippingAddress = ref("");
    const notes = ref("");
    const processingOrder = ref(false);
    const courierOptions = [
      { id: 1, name: "Kurir Ekspres (J&T Express)", cost: 15e3, eta: "1 - 2 hari kerja" },
      { id: 2, name: "Hemat Reguler (SiCepat Halo)", cost: 1e4, eta: "3 - 5 hari kerja" },
      { id: 3, name: "Kargo & Barang Berat (JNE Trucking)", cost: 25e3, eta: "4 - 7 hari kerja" }
    ];
    const selectedCourier = ref(courierOptions[0].name);
    const paymentMethods = [
      { id: 1, name: "Transfer Bank / Virtual Account (BCA)", desc: "Verifikasi pembayaran otomatis 24/7 secara instan" },
      { id: 2, name: "Kartu Kredit / Debit (VISA / MasterCard)", desc: "Pembayaran terenkripsi 3D-Secure yang aman" },
      { id: 3, name: "Dompet Digital / QRIS Instan", desc: "Pindai dan bayar langsung dari aplikasi mobile banking atau e-wallet" },
      { id: 4, name: "Bayar di Tempat (COD)", desc: "Bayar tunai langsung ke kurir saat pesanan tiba" }
    ];
    const selectedPayment = ref(paymentMethods[0].name);
    const shippingCost = computed(() => {
      const selected = courierOptions.find((c) => c.name === selectedCourier.value);
      return selected ? selected.cost : 15e3;
    });
    const grandTotal = computed(() => {
      return cartStore.totalAmount + shippingCost.value + 1e3;
    });
    watch(() => authStore.user, (u) => {
      if (u) {
        if (!customerName.value) customerName.value = u.name || "";
        if (!customerPhone.value) customerPhone.value = u.phone || "";
        if (!shippingAddress.value) shippingAddress.value = u.address || "";
      }
    }, { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TheHeader = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_TheFooter = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#f4f5f8] flex flex-col justify-between" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
      _push(`<main class="w-full px-4 sm:px-6 lg:px-10 py-8 flex-1 space-y-6"><nav class="flex items-center space-x-2 text-xs text-gray-500">`);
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
        to: "/cart",
        class: "hover:text-[#233a95]"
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
      _push(`<span>/</span><span class="text-gray-900 font-medium">Checkout Pesanan</span></nav><div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"><div class="h-1 bg-[#233a95]"></div><div class="p-6"><div class="flex items-center gap-2 text-[#233a95] font-extrabold text-sm mb-4"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg><span class="uppercase tracking-wider">Alamat Pengiriman &amp; Informasi Kontak</span></div><div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs"><div><label class="block text-gray-700 font-bold mb-1">Nama Lengkap Penerima</label><input${ssrRenderAttr("value", unref(customerName))} type="text" placeholder="Masukkan nama lengkap penerima" class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div><div><label class="block text-gray-700 font-bold mb-1">No. Telepon / WhatsApp</label><input${ssrRenderAttr("value", unref(customerPhone))} type="text" placeholder="contoh: 081234567890" class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div><div class="md:col-span-2"><label class="block text-gray-700 font-bold mb-1">Alamat Pengiriman Lengkap (Jalan, Gedung, Kota, Kode Pos)</label><textarea rows="2" placeholder="Masukkan alamat tujuan pengiriman secara lengkap" class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]">${ssrInterpolate(unref(shippingAddress))}</textarea></div><div class="md:col-span-2"><label class="block text-gray-700 font-bold mb-1">Catatan Pengiriman (Opsional)</label><input${ssrRenderAttr("value", unref(notes))} type="text" placeholder="contoh: Titipkan ke satpam, harap hati-hati" class="w-full px-3.5 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div></div></div></div><div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6"><h2 class="font-extrabold text-gray-900 text-sm mb-4 uppercase tracking-wider">Ringkasan Produk Pesanan</h2><div class="divide-y divide-gray-100 text-xs"><!--[-->`);
      ssrRenderList(unref(cartStore).items, (item) => {
        _push(`<div class="py-3 flex items-center justify-between gap-4"><div class="flex items-center gap-3"><div class="w-14 h-14 rounded border border-gray-200 bg-white p-1 flex-shrink-0 flex items-center justify-center"><img${ssrRenderAttr("src", item.product.image_url)}${ssrRenderAttr("alt", item.product.name)} class="w-full h-full object-contain"></div><div><p class="font-bold text-gray-800 text-sm">${ssrInterpolate(item.product.name)}</p><p class="text-gray-400 text-[11px]">Jumlah: ${ssrInterpolate(item.quantity)} x ${ssrInterpolate(unref(formatRupiah)(item.product.discount_price > 0 ? item.product.discount_price : item.product.price))}</p></div></div><div class="font-extrabold text-gray-900 text-sm">${ssrInterpolate(unref(formatRupiah)((item.product.discount_price > 0 ? item.product.discount_price : item.product.price) * item.quantity))}</div></div>`);
      });
      _push(`<!--]--></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-6"><div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6"><h3 class="font-extrabold text-gray-900 text-xs uppercase tracking-wider mb-4">Pilih Kurir Pengiriman</h3><div class="space-y-3 text-xs"><!--[-->`);
      ssrRenderList(courierOptions, (c) => {
        _push(`<label class="${ssrRenderClass([unref(selectedCourier) === c.name ? "border-[#233a95] bg-blue-50/30" : "border-gray-200", "flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-blue-50/40 transition"])}"><div class="flex items-center gap-3"><input type="radio"${ssrIncludeBooleanAttr(ssrLooseEqual(unref(selectedCourier), c.name)) ? " checked" : ""}${ssrRenderAttr("value", c.name)} class="text-[#233a95] focus:ring-[#233a95]"><div><span class="font-bold text-gray-800 block">${ssrInterpolate(c.name)}</span><span class="text-gray-400 text-[11px]">Estimasi Pengiriman: ${ssrInterpolate(c.eta)}</span></div></div><span class="font-bold text-[#233a95]">${ssrInterpolate(unref(formatRupiah)(c.cost))}</span></label>`);
      });
      _push(`<!--]--></div></div><div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6"><h3 class="font-extrabold text-gray-900 text-xs uppercase tracking-wider mb-4">Pilih Metode Pembayaran</h3><div class="space-y-3 text-xs"><!--[-->`);
      ssrRenderList(paymentMethods, (p) => {
        _push(`<label class="${ssrRenderClass([unref(selectedPayment) === p.name ? "border-[#233a95] bg-blue-50/30" : "border-gray-200", "flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:bg-blue-50/40 transition"])}"><input type="radio"${ssrIncludeBooleanAttr(ssrLooseEqual(unref(selectedPayment), p.name)) ? " checked" : ""}${ssrRenderAttr("value", p.name)} class="mt-1 text-[#233a95] focus:ring-[#233a95]"><div><span class="font-bold text-gray-800 block">${ssrInterpolate(p.name)}</span><span class="text-gray-400 text-[11px]">${ssrInterpolate(p.desc)}</span></div></label>`);
      });
      _push(`<!--]--></div></div></div><div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6"><div class="flex flex-col items-end space-y-2 text-xs text-gray-600 border-b border-gray-100 pb-4"><div class="flex justify-between w-80"><span>Subtotal Produk:</span><span class="font-bold text-gray-800">${ssrInterpolate(unref(formatRupiah)(unref(cartStore).totalAmount))}</span></div><div class="flex justify-between w-80"><span>Ongkos Kirim:</span><span class="font-bold text-gray-800">${ssrInterpolate(unref(formatRupiah)(unref(shippingCost)))}</span></div><div class="flex justify-between w-80"><span>Biaya Layanan &amp; Asuransi:</span><span class="font-bold text-gray-800">${ssrInterpolate(unref(formatRupiah)(1e3))}</span></div><div class="flex justify-between w-80 pt-2 text-base text-gray-900 font-bold border-t border-gray-100"><span>Total Pembayaran:</span><span class="text-2xl font-black text-[#233a95]">${ssrInterpolate(unref(formatRupiah)(unref(grandTotal)))}</span></div></div><div class="flex flex-col sm:flex-row items-center justify-between pt-5 gap-4"><p class="text-[11px] text-gray-500"> Dengan mengklik &quot;Buat Pesanan Sekarang&quot;, Anda menyetujui Syarat &amp; Ketentuan serta Kebijakan Privasi nyala.lab. </p><button${ssrIncludeBooleanAttr(unref(processingOrder)) ? " disabled" : ""} class="bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 px-10 py-3.5 rounded-sm font-black text-xs uppercase tracking-wider shadow-md transition disabled:opacity-50 flex items-center gap-2">`);
      if (unref(processingOrder)) {
        _push(`<span>Memproses Pesanan...</span>`);
      } else {
        _push(`<span>BUAT PESANAN SEKARANG</span>`);
      }
      _push(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg></button></div></div></main>`);
      _push(ssrRenderComponent(_component_TheFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/checkout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=checkout-BvWr15nX.js.map
