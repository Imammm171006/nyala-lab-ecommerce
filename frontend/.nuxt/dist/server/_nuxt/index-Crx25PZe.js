import { _ as _sfc_main$1, a as _sfc_main$3 } from "./TheFooter-CFXLPPPx.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-D1cV7UDy.js";
import { _ as _sfc_main$2 } from "./ProductCard-ClI9QCnp.js";
import { defineComponent, ref, watch, mergeProps, withCtx, createTextVNode, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import { d as useRoute, e as useRouter, c as useApi } from "../server.mjs";
import "pinia";
import "./useFormat-Dh4jVfWy.js";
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
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    useRouter();
    const api = useApi();
    const products = ref([]);
    const categories = ref([]);
    const loading = ref(true);
    const searchQuery = ref(String(route.query.q || ""));
    const selectedCategory = ref(String(route.query.category_id || ""));
    const minPrice = ref(String(route.query.min_price || ""));
    const maxPrice = ref(String(route.query.max_price || ""));
    const sortOption = ref(String(route.query.sort || "latest"));
    const fetchProducts = async () => {
      loading.value = true;
      try {
        const queryParams = {};
        if (searchQuery.value) queryParams.q = searchQuery.value;
        if (selectedCategory.value) queryParams.category_id = selectedCategory.value;
        if (minPrice.value) queryParams.min_price = minPrice.value;
        if (maxPrice.value) queryParams.max_price = maxPrice.value;
        if (sortOption.value) queryParams.sort = sortOption.value;
        const qs = new URLSearchParams(queryParams).toString();
        const res = await api.get(`/products${qs ? "?" + qs : ""}`);
        if (res && res.data) {
          products.value = res.data;
        }
      } catch (err) {
        console.error("Error fetching products", err);
      } finally {
        loading.value = false;
      }
    };
    watch(() => route.query, () => {
      searchQuery.value = String(route.query.q || "");
      selectedCategory.value = String(route.query.category_id || "");
      fetchProducts();
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TheHeader = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_ProductCard = _sfc_main$2;
      const _component_TheFooter = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#f4f5f8] flex flex-col justify-between" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
      _push(`<main class="w-full px-4 sm:px-6 lg:px-10 py-6 flex-1"><nav class="flex items-center space-x-2 text-xs text-gray-500 mb-6">`);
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
      _push(`<span>/</span><span class="text-gray-900 font-medium">Katalog Toko</span></nav><div class="flex flex-col md:flex-row gap-6"><aside class="w-full md:w-64 flex-shrink-0 bg-white p-5 rounded-lg shadow-sm border border-gray-200 h-fit"><div class="flex items-center gap-2 pb-3 mb-4 border-b border-gray-200"><svg class="w-4 h-4 text-[#233a95]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg><h3 class="font-extrabold text-xs text-gray-900 uppercase tracking-wider">Filter Katalog</h3></div><div class="mb-6"><h4 class="font-bold text-xs text-gray-700 uppercase mb-2.5">Semua Kategori</h4><div class="space-y-1 text-xs max-h-60 overflow-y-auto pr-1"><button class="${ssrRenderClass([
        "w-full text-left py-1.5 px-2.5 rounded transition flex items-center justify-between",
        unref(selectedCategory) === "" ? "bg-blue-50 text-[#233a95] font-bold" : "text-gray-600 hover:text-gray-900"
      ])}"><span>Semua Produk</span>`);
      if (unref(selectedCategory) === "") {
        _push(`<span>✓</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<button class="${ssrRenderClass([
          "w-full text-left py-1.5 px-2.5 rounded transition flex items-center justify-between",
          unref(selectedCategory) === String(cat.id) ? "bg-blue-50 text-[#233a95] font-bold" : "text-gray-600 hover:text-gray-900"
        ])}"><span class="truncate">${ssrInterpolate(cat.name)}</span>`);
        if (unref(selectedCategory) === String(cat.id)) {
          _push(`<span>✓</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button>`);
      });
      _push(`<!--]--></div></div><div class="mb-6 pt-4 border-t border-gray-100"><h4 class="font-bold text-xs text-gray-700 uppercase mb-2.5">Rentang Harga (Rp)</h4><div class="space-y-2"><input${ssrRenderAttr("value", unref(minPrice))} type="number" placeholder="Rp Min" class="w-full px-3 py-1.5 text-xs border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"><input${ssrRenderAttr("value", unref(maxPrice))} type="number" placeholder="Rp Max" class="w-full px-3 py-1.5 text-xs border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"><button class="w-full bg-[#233a95] hover:bg-[#1a2b6b] text-white py-2 rounded text-xs font-bold shadow-sm transition uppercase tracking-wider"> Terapkan Filter </button></div></div><button class="w-full border border-gray-300 text-gray-600 hover:text-red-600 hover:border-red-400 py-1.5 rounded text-xs font-medium transition"> Hapus Semua Filter </button></aside><div class="flex-1"><div class="bg-white p-3.5 rounded-lg shadow-sm border border-gray-200 mb-5 flex flex-wrap items-center justify-between gap-3 text-xs"><div class="flex items-center gap-2 flex-wrap"><span class="text-gray-500 font-medium">Urutkan Berdasarkan:</span><button class="${ssrRenderClass([
        "px-3 py-1.5 rounded transition font-semibold",
        unref(sortOption) === "latest" ? "bg-[#233a95] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      ])}"> Terbaru </button><button class="${ssrRenderClass([
        "px-3 py-1.5 rounded transition font-semibold",
        unref(sortOption) === "popular" ? "bg-[#233a95] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      ])}"> Populer </button><button class="${ssrRenderClass([
        "px-3 py-1.5 rounded transition font-semibold",
        unref(sortOption) === "price_asc" ? "bg-[#233a95] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      ])}"> Harga: Terendah ke Tertinggi </button><button class="${ssrRenderClass([
        "px-3 py-1.5 rounded transition font-semibold",
        unref(sortOption) === "price_desc" ? "bg-[#233a95] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      ])}"> Harga: Tertinggi ke Terendah </button></div><div class="text-gray-500 font-medium"> Tampilkan <strong class="text-gray-900">${ssrInterpolate(unref(products).length)}</strong> produk </div></div>`);
      if (unref(searchQuery)) {
        _push(`<div class="text-xs text-gray-600 mb-4 bg-white p-3 rounded border border-gray-200"> Hasil pencarian untuk: <strong class="text-[#233a95]">&quot;${ssrInterpolate(unref(searchQuery))}&quot;</strong></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(loading)) {
        _push(`<div class="bg-white p-16 text-center text-gray-400 rounded-lg shadow-sm border border-gray-200 text-xs"> Memuat katalog produk... </div>`);
      } else if (unref(products).length > 0) {
        _push(`<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4"><!--[-->`);
        ssrRenderList(unref(products), (product) => {
          _push(ssrRenderComponent(_component_ProductCard, {
            key: product.id,
            product
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="bg-white p-16 text-center rounded-lg shadow-sm border border-gray-200"><svg class="w-16 h-16 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg><h4 class="font-bold text-gray-800 mb-1 text-sm">Produk tidak ditemukan</h4><p class="text-xs text-gray-500 mb-4">Coba cari dengan kata kunci lain atau hapus filter yang aktif.</p><button class="bg-[#233a95] text-white px-6 py-2 rounded text-xs font-bold shadow-sm hover:bg-[#1a2b6b] transition"> Reset Filter </button></div>`);
      }
      _push(`</div></div></main>`);
      _push(ssrRenderComponent(_component_TheFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-Crx25PZe.js.map
