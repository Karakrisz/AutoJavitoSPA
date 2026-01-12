import { _ as _sfc_main$1 } from './NuxtImg-C3-gXZBr.mjs';
import { useSSRContext, defineComponent, ref, mergeProps } from 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate } from 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/vue/server-renderer/index.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './server.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/ofetch/dist/node.mjs';
import '../nitro/nitro.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/h3/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/ufo/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/destr/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/hookable/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/unenv/runtime/fetch/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/klona/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/defu/dist/defu.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/scule/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/unstorage/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/unstorage/drivers/fs.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/unstorage/drivers/lru-cache.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/radix3/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/unctx/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/unenv/runtime/npm/consola.mjs';
import 'node:fs';
import 'node:url';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/pathe/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/nodemailer/lib/nodemailer.js';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/@dword-design/functions/dist/index.js';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/ipx/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/ohash/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/unhead/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/@unhead/shared/dist/index.mjs';
import 'file:///Applications/XAMPP/xamppfiles/htdocs/SymbolGymAPI/node_modules/vue-router/dist/vue-router.node.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "feliratkozas",
  __ssrInlineRender: true,
  setup(__props) {
    const form = ref({
      name: "",
      phonenumber: "",
      email: "",
      gender: "",
      age: "",
      birthdate: "",
      weight: "",
      height: "",
      illness: "",
      injury: "",
      trainingFrequency: "",
      trainingGoal: ""
    });
    const isSent = ref(false);
    const isLoading = ref(false);
    ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtImg = _sfc_main$1;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "relative flex items-center justify-center min-h-screen bg-black" }, _attrs))} data-v-09ecb0b8>`);
      _push(ssrRenderComponent(_component_NuxtImg, {
        src: "/img/form-bg.webp",
        alt: "Background",
        class: "absolute inset-0 object-cover w-full h-full max-w-6xl"
      }, null, _parent));
      _push(`<div class="container relative z-10 py-20 bg-black bg-opacity-75 md:bg-opacity-0" data-v-09ecb0b8><div class="max-w-4xl mx-auto" data-v-09ecb0b8><div class="mb-12 text-center md:text-right" data-v-09ecb0b8><h2 class="mb-2 text-4xl font-extrabold text-primary font-shoulders" data-v-09ecb0b8> KLIENS FELIRATKOZ\xC1S </h2><p class="text-sm text-white" data-v-09ecb0b8> T\xF6ltsd ki az al\xE1bbi \u0171rlapot \xFAj kliens regisztr\xE1ci\xF3j\xE1hoz! </p></div><form class="grid gap-6 md:grid-cols-2 form-container" data-v-09ecb0b8><div class="space-y-6" data-v-09ecb0b8><h3 class="text-lg font-bold text-primary font-shoulders" data-v-09ecb0b8>ALAPADATOK</h3><div class="w-full" data-v-09ecb0b8><input type="text" placeholder="N\xC9V *" id="name"${ssrRenderAttr("value", form.value.name)} required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><input type="tel" placeholder="TELEFONSZ\xC1M *" id="phonenumber"${ssrRenderAttr("value", form.value.phonenumber)} required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><input type="email" placeholder="E-MAIL C\xCDM *" id="email"${ssrRenderAttr("value", form.value.email)} required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><select id="gender" required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8><option value="" disabled selected class="bg-black" data-v-09ecb0b8>NEME *</option><option value="ferfi" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.gender) ? ssrLooseContain(form.value.gender, "ferfi") : ssrLooseEqual(form.value.gender, "ferfi")) ? " selected" : ""}>F\xE9rfi</option><option value="no" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.gender) ? ssrLooseContain(form.value.gender, "no") : ssrLooseEqual(form.value.gender, "no")) ? " selected" : ""}>N\u0151</option><option value="egyeb" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.gender) ? ssrLooseContain(form.value.gender, "egyeb") : ssrLooseEqual(form.value.gender, "egyeb")) ? " selected" : ""}>Egy\xE9b</option></select></div><div class="w-full" data-v-09ecb0b8><input type="number" placeholder="KOR *" id="age"${ssrRenderAttr("value", form.value.age)} required min="10" max="100"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><input type="date" placeholder="SZ\xDCLET\xC9SI D\xC1TUM *" id="birthdate"${ssrRenderAttr("value", form.value.birthdate)} required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8><label class="text-xs text-gray-400" data-v-09ecb0b8>SZ\xDCLET\xC9SI D\xC1TUM *</label></div></div><div class="space-y-6" data-v-09ecb0b8><h3 class="text-lg font-bold text-primary font-shoulders" data-v-09ecb0b8>FIZIKAI ADATOK</h3><div class="w-full" data-v-09ecb0b8><input type="number" placeholder="TESTS\xDALY (KG) *" id="weight"${ssrRenderAttr("value", form.value.weight)} required min="30" max="300" step="0.1"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><input type="number" placeholder="TESTMAGASS\xC1G (CM) *" id="height"${ssrRenderAttr("value", form.value.height)} required min="100" max="250"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><textarea placeholder="BETEGS\xC9G (HA VAN)" id="illness" rows="2"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 resize-none focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8>${ssrInterpolate(form.value.illness)}</textarea></div><div class="w-full" data-v-09ecb0b8><textarea placeholder="S\xC9R\xDCL\xC9S (HA VAN)" id="injury" rows="2"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 resize-none focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8>${ssrInterpolate(form.value.injury)}</textarea></div><div class="w-full" data-v-09ecb0b8><select id="trainingFrequency" required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8><option value="" disabled selected class="bg-black" data-v-09ecb0b8>EDZ\xC9S GYAKORIS\xC1G *</option><option value="hetente-1" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "hetente-1") : ssrLooseEqual(form.value.trainingFrequency, "hetente-1")) ? " selected" : ""}>Hetente 1x</option><option value="hetente-2" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "hetente-2") : ssrLooseEqual(form.value.trainingFrequency, "hetente-2")) ? " selected" : ""}>Hetente 2x</option><option value="hetente-3" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "hetente-3") : ssrLooseEqual(form.value.trainingFrequency, "hetente-3")) ? " selected" : ""}>Hetente 3x</option><option value="hetente-4" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "hetente-4") : ssrLooseEqual(form.value.trainingFrequency, "hetente-4")) ? " selected" : ""}>Hetente 4x</option><option value="hetente-5+" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "hetente-5+") : ssrLooseEqual(form.value.trainingFrequency, "hetente-5+")) ? " selected" : ""}>Hetente 5x vagy t\xF6bb</option><option value="alkalmi" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "alkalmi") : ssrLooseEqual(form.value.trainingFrequency, "alkalmi")) ? " selected" : ""}>Alkalmi</option></select></div><div class="w-full" data-v-09ecb0b8><textarea placeholder="EDZ\xC9S C\xC9L *" id="trainingGoal" required rows="3"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 resize-none focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8>${ssrInterpolate(form.value.trainingGoal)}</textarea></div></div><div class="mt-8 md:col-span-2" data-v-09ecb0b8>`);
      if (!isSent.value) {
        _push(`<div class="text-center" data-v-09ecb0b8><button type="submit"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} aria-label="submit" class="px-[39px] py-[17px] font-extrabold text-xl text-white transition duration-300 bg-primary font-shoulders hover:bg-red-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" data-v-09ecb0b8>${ssrInterpolate(isLoading.value ? "K\xDCLD\xC9S..." : "FELIRATKOZ\xC1S")}</button><p class="mt-4 text-xs text-gray-400" data-v-09ecb0b8> A FELIRATKOZ\xC1S GOMBRA KATTINTVA ELFOGADOM AZ ADATV\xC9DELMI NYILATKOZATOT. </p></div>`);
      } else {
        _push(`<!---->`);
      }
      if (isSent.value) {
        _push(`<div class="p-6 text-center bg-green-900 bg-opacity-50 rounded" data-v-09ecb0b8><p class="text-lg font-semibold text-white" data-v-09ecb0b8> \u2713 Sikeres feliratkoz\xE1s! </p><p class="mt-2 text-white" data-v-09ecb0b8> A kliens adatai sikeresen r\xF6gz\xEDt\xE9sre ker\xFCltek. </p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></form></div></div></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/feliratkozas.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const feliratkozas = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-09ecb0b8"]]);

export { feliratkozas as default };
//# sourceMappingURL=feliratkozas-BeI3p5FR.mjs.map
