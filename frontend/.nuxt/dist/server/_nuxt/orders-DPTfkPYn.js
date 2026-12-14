import { _ as _sfc_main$1, a as _sfc_main$2 } from "./TheFooter-CFXLPPPx.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-D1cV7UDy.js";
import { defineComponent, ref, mergeProps, withCtx, createTextVNode, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import { u as useAuthStore, c as useApi } from "../server.mjs";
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
  __name: "orders",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    useApi();
    const { formatRupiah, formatDate } = useFormat();
    const orders = ref([]);
    const loading = ref(false);
    const activeTab = ref("all");
    const selectedOrder = ref(null);
    const tabs = [
      { label: "Semua", value: "all" },
      { label: "Belum Bayar", value: "pending" },
      { label: "Sedang Dikemas", value: "processing" },
      { label: "Dikirim", value: "shipped" },
      { label: "Selesai", value: "completed" },
      { label: "Dibatalkan", value: "cancelled" }
    ];
    const getStatusLabel = (status) => {
      switch (status) {
        case "pending":
          return "Belum Bayar";
        case "processing":
          return "Sedang Dikemas";
        case "shipped":
          return "Sedang Dikirim";
        case "completed":
          return "Pesanan Selesai";
        case "cancelled":
          return "Dibatalkan";
        default:
          return status;
      }
    };
    const getStatusBadgeClass = (status) => {
      switch (status) {
        case "pending":
          return "bg-amber-100 text-amber-800";
        case "processing":
          return "bg-blue-100 text-blue-800";
        case "shipped":
          return "bg-purple-100 text-purple-800";
        case "completed":
          return "bg-emerald-100 text-emerald-800";
        case "cancelled":
          return "bg-rose-100 text-rose-800";
        default:
          return "bg-gray-100 text-gray-800";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TheHeader = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_TheFooter = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#f4f5f8] flex flex-col justify-between" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
      _push(`<main class="w-full px-4 sm:px-6 lg:px-10 py-8 flex-1"><div class="flex items-center justify-between mb-6"><h1 class="text-xl font-extrabold text-gray-900 flex items-center gap-2"><svg class="w-6 h-6 text-[#233a95]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg> Pesanan &amp; Lacak Pengiriman </h1>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "text-xs text-[#233a95] font-bold hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Lanjut Belanja → `);
          } else {
            return [
              createTextVNode(" Lanjut Belanja → ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="bg-white rounded-t-lg shadow-sm border border-gray-200 flex overflow-x-auto text-xs font-bold text-gray-600"><!--[-->`);
      ssrRenderList(tabs, (tab) => {
        _push(`<button class="${ssrRenderClass([
          "py-3.5 px-6 whitespace-nowrap border-b-2 transition flex items-center gap-1.5",
          unref(activeTab) === tab.value ? "border-[#233a95] text-[#233a95]" : "border-transparent hover:text-[#233a95]"
        ])}"><span>${ssrInterpolate(tab.label)}</span></button>`);
      });
      _push(`<!--]--></div>`);
      if (unref(loading)) {
        _push(`<div class="bg-white p-12 text-center text-gray-400 rounded-b-lg shadow-sm border border-gray-200 border-t-0 text-xs"> Memuat riwayat pesanan Anda... </div>`);
      } else if (unref(orders).length === 0) {
        _push(`<div class="bg-white p-16 text-center rounded-b-lg shadow-sm border border-gray-200 border-t-0"><div class="w-20 h-20 rounded-full bg-blue-50 text-[#233a95] flex items-center justify-center mx-auto mb-3"><svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg></div><h3 class="text-sm font-bold text-gray-800 mb-1">Belum Ada Pesanan</h3><p class="text-xs text-gray-400 mb-4">Pesanan yang Anda buat akan dilacak dan ditampilkan di sini.</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "bg-[#fcbe00] hover:bg-[#e0a800] text-gray-950 px-6 py-2 rounded text-xs font-bold uppercase tracking-wider transition shadow-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Mulai Belanja `);
            } else {
              return [
                createTextVNode(" Mulai Belanja ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="space-y-4 mt-4"><!--[-->`);
        ssrRenderList(unref(orders), (order) => {
          _push(`<div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4"><div class="flex flex-wrap items-center justify-between pb-3 border-b border-gray-100 gap-2 text-xs"><div class="flex items-center gap-3"><span class="font-bold text-gray-800">Shopee Mall Resmi</span><span class="text-gray-300">|</span><span class="font-mono text-gray-500 font-semibold">${ssrInterpolate(order.invoice_number)}</span><span class="text-gray-300">•</span><span class="text-gray-400">${ssrInterpolate(unref(formatDate)(order.created_at))}</span></div><div class="flex items-center gap-2"><span class="${ssrRenderClass([getStatusBadgeClass(order.status), "text-[11px] uppercase font-bold px-2.5 py-0.5 rounded-full"])}">${ssrInterpolate(getStatusLabel(order.status))}</span></div></div><div class="divide-y divide-gray-50 text-xs"><!--[-->`);
          ssrRenderList(order.items, (item) => {
            _push(`<div class="py-2.5 flex items-center justify-between gap-4"><div class="flex items-center gap-3"><img${ssrRenderAttr("src", item.product?.image_url || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200")}${ssrRenderAttr("alt", item.product_name)} class="w-14 h-14 object-cover rounded border border-gray-200"><div><h4 class="font-medium text-gray-800 line-clamp-1">${ssrInterpolate(item.product_name)}</h4><p class="text-gray-400 text-[10px] mt-0.5">x${ssrInterpolate(item.quantity)}</p></div></div><div class="text-right font-semibold text-gray-800">${ssrInterpolate(unref(formatRupiah)(item.subtotal))}</div></div>`);
          });
          _push(`<!--]--></div><div class="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs"><div class="text-gray-500 text-[11px]"> Kurir: <strong>${ssrInterpolate(order.shipping_method)}</strong> | Pembayaran: <strong>${ssrInterpolate(order.payment_method)}</strong></div><div class="flex items-center gap-4"><div class="flex items-baseline gap-1"><span class="text-gray-600">Total Pesanan:</span><span class="text-base font-bold text-[#233a95]">${ssrInterpolate(unref(formatRupiah)(order.grand_total))}</span></div><button class="border border-gray-300 hover:border-[#233a95] hover:text-[#233a95] text-gray-700 px-4 py-1.5 rounded transition font-bold text-xs"> Rincian Pesanan </button></div></div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</main>`);
      if (unref(selectedOrder)) {
        _push(`<div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs"><div class="bg-white rounded-lg max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4 text-xs"><div class="flex items-center justify-between pb-3 border-b border-gray-200"><div><h3 class="font-bold text-base text-gray-900">Rincian Pesanan</h3><p class="font-mono text-gray-500 font-semibold">${ssrInterpolate(unref(selectedOrder).invoice_number)}</p></div><button class="text-gray-400 hover:text-gray-600 text-lg font-bold">✕</button></div><div class="space-y-3"><div class="bg-orange-50 p-3 rounded border border-orange-100"><div class="flex justify-between items-center"><span class="font-bold text-gray-700">Status Pesanan:</span><span class="${ssrRenderClass([getStatusBadgeClass(unref(selectedOrder).status), "uppercase font-bold px-2 py-0.5 rounded text-[10px]"])}">${ssrInterpolate(getStatusLabel(unref(selectedOrder).status))}</span></div></div><div><h4 class="font-bold text-gray-700 uppercase mb-1">Alamat Penerima</h4><div class="p-3 bg-gray-50 rounded border border-gray-200 text-gray-700 leading-relaxed"><p class="font-bold">${ssrInterpolate(unref(selectedOrder).customer_name)} (${ssrInterpolate(unref(selectedOrder).customer_phone)})</p><p>${ssrInterpolate(unref(selectedOrder).shipping_address)}</p>`);
        if (unref(selectedOrder).notes) {
          _push(`<p class="mt-1 text-gray-500 italic">Catatan: &quot;${ssrInterpolate(unref(selectedOrder).notes)}&quot;</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div><h4 class="font-bold text-gray-700 uppercase mb-2">Item Pembelian</h4><div class="divide-y divide-gray-100 border rounded"><!--[-->`);
        ssrRenderList(unref(selectedOrder).items, (item) => {
          _push(`<div class="p-2.5 flex justify-between items-center"><div><p class="font-medium text-gray-800">${ssrInterpolate(item.product_name)}</p><p class="text-[10px] text-gray-400">${ssrInterpolate(item.quantity)} x ${ssrInterpolate(unref(formatRupiah)(item.product_price))}</p></div><span class="font-bold text-gray-800">${ssrInterpolate(unref(formatRupiah)(item.subtotal))}</span></div>`);
        });
        _push(`<!--]--></div></div><div class="pt-2 border-t border-gray-100 space-y-1.5 text-gray-600"><div class="flex justify-between"><span>Subtotal Produk:</span><span>${ssrInterpolate(unref(formatRupiah)(unref(selectedOrder).total_product_price))}</span></div><div class="flex justify-between"><span>Ongkos Kirim (${ssrInterpolate(unref(selectedOrder).shipping_method)}):</span><span>${ssrInterpolate(unref(formatRupiah)(unref(selectedOrder).shipping_cost))}</span></div><div class="flex justify-between font-bold text-sm text-gray-900 pt-2 border-t"><span>Total Pembayaran:</span><span class="text-[#233a95] font-black">${ssrInterpolate(unref(formatRupiah)(unref(selectedOrder).grand_total))}</span></div></div></div><div class="pt-3 border-t flex justify-end"><button class="bg-gray-800 hover:bg-gray-700 text-white px-5 py-2 rounded font-semibold text-xs transition"> Tutup </button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_TheFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/orders.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=orders-DPTfkPYn.js.map
