import { _ as __nuxt_component_0 } from './nuxt-link-D1cV7UDy.mjs';
import { ref, computed, mergeProps, withCtx, unref, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { a as useCartStore } from './server.mjs';

const _sfc_main = {
  __name: "ProductCard",
  __ssrInlineRender: true,
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  emits: ["add-to-cart", "toggle-wishlist"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    useCartStore();
    const wishlisted = ref(false);
    const name = computed(() => props.product.name || props.product.title || "Produk");
    const image = computed(() => {
      var _a;
      const raw = props.product.image_url || props.product.image || props.product.thumbnail || ((_a = props.product.images) == null ? void 0 : _a[0]);
      if (!raw) return "/placeholder.png";
      return raw.startsWith("http") ? raw : `http://localhost:8080${raw}`;
    });
    const category = computed(() => {
      var _a;
      return ((_a = props.product.category) == null ? void 0 : _a.name) || props.product.category || "";
    });
    const price = computed(() => Number(props.product.price || 0));
    const oldPrice = computed(() => Number(props.product.old_price || props.product.oldPrice || 0));
    const discount = computed(() => {
      if (oldPrice.value > price.value && oldPrice.value > 0) {
        return Math.round((oldPrice.value - price.value) / oldPrice.value * 100);
      }
      return 0;
    });
    const formatRupiah = (value) => "Rp" + Number(value).toLocaleString("id-ID");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "group" }, _attrs))}><div class="relative aspect-square overflow-hidden rounded-3xl bg-blush-50">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/products/${__props.product.id}`
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", unref(image))}${ssrRenderAttr("alt", unref(name))} loading="lazy" class="h-full w-full object-cover transition duration-500 group-hover:scale-105"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: unref(image),
                alt: unref(name),
                loading: "lazy",
                class: "h-full w-full object-cover transition duration-500 group-hover:scale-105"
              }, null, 8, ["src", "alt"])
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(discount)) {
        _push(`<span class="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-blush-600 backdrop-blur"> -${ssrInterpolate(unref(discount))}% </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="button" aria-label="Simpan ke favorit" class="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur transition hover:bg-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="${ssrRenderClass([unref(wishlisted) ? "fill-blush-500 stroke-blush-500" : "fill-none stroke-ink", "h-4 w-4"])}" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"></path></svg></button><button type="button" class="absolute bottom-3 left-3 right-3 translate-y-3 rounded-full bg-ink py-3 text-sm font-medium text-white opacity-0 transition duration-300 hover:bg-blush-600 group-hover:translate-y-0 group-hover:opacity-100"> Tambah ke Keranjang </button></div><div class="mt-4 px-1">`);
      if (unref(category)) {
        _push(`<p class="text-xs uppercase tracking-widest text-ink/50">${ssrInterpolate(unref(category))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/product/${__props.product.slug || __props.product.id}`
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h3 class="mt-1 line-clamp-2 text-base font-medium leading-snug transition hover:text-blush-600"${_scopeId}>${ssrInterpolate(unref(name))}</h3>`);
          } else {
            return [
              createVNode("h3", { class: "mt-1 line-clamp-2 text-base font-medium leading-snug transition hover:text-blush-600" }, toDisplayString(unref(name)), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="mt-2 flex items-baseline gap-2"><span class="text-sm font-semibold text-blush-600">${ssrInterpolate(formatRupiah(unref(price)))}</span>`);
      if (unref(oldPrice) > unref(price)) {
        _push(`<span class="text-xs text-ink/40 line-through">${ssrInterpolate(formatRupiah(unref(oldPrice)))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></article>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProductCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=ProductCard-ClI9QCnp.mjs.map
