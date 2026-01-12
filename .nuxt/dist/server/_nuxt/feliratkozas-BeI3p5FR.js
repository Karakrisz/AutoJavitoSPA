import { _ as _sfc_main$1 } from "./NuxtImg-C3-gXZBr.js";
import { defineComponent, ref, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate } from "vue/server-renderer";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "../server.mjs";
import "ofetch";
import "#internal/nuxt/paths";
import "hookable";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "ufo";
import "destr";
import "klona";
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
      _push(`<div class="container relative z-10 py-20 bg-black bg-opacity-75 md:bg-opacity-0" data-v-09ecb0b8><div class="max-w-4xl mx-auto" data-v-09ecb0b8><div class="mb-12 text-center md:text-right" data-v-09ecb0b8><h2 class="mb-2 text-4xl font-extrabold text-primary font-shoulders" data-v-09ecb0b8> KLIENS FELIRATKOZÁS </h2><p class="text-sm text-white" data-v-09ecb0b8> Töltsd ki az alábbi űrlapot új kliens regisztrációjához! </p></div><form class="grid gap-6 md:grid-cols-2 form-container" data-v-09ecb0b8><div class="space-y-6" data-v-09ecb0b8><h3 class="text-lg font-bold text-primary font-shoulders" data-v-09ecb0b8>ALAPADATOK</h3><div class="w-full" data-v-09ecb0b8><input type="text" placeholder="NÉV *" id="name"${ssrRenderAttr("value", form.value.name)} required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><input type="tel" placeholder="TELEFONSZÁM *" id="phonenumber"${ssrRenderAttr("value", form.value.phonenumber)} required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><input type="email" placeholder="E-MAIL CÍM *" id="email"${ssrRenderAttr("value", form.value.email)} required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><select id="gender" required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8><option value="" disabled selected class="bg-black" data-v-09ecb0b8>NEME *</option><option value="ferfi" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.gender) ? ssrLooseContain(form.value.gender, "ferfi") : ssrLooseEqual(form.value.gender, "ferfi")) ? " selected" : ""}>Férfi</option><option value="no" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.gender) ? ssrLooseContain(form.value.gender, "no") : ssrLooseEqual(form.value.gender, "no")) ? " selected" : ""}>Nő</option><option value="egyeb" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.gender) ? ssrLooseContain(form.value.gender, "egyeb") : ssrLooseEqual(form.value.gender, "egyeb")) ? " selected" : ""}>Egyéb</option></select></div><div class="w-full" data-v-09ecb0b8><input type="number" placeholder="KOR *" id="age"${ssrRenderAttr("value", form.value.age)} required min="10" max="100"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><input type="date" placeholder="SZÜLETÉSI DÁTUM *" id="birthdate"${ssrRenderAttr("value", form.value.birthdate)} required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8><label class="text-xs text-gray-400" data-v-09ecb0b8>SZÜLETÉSI DÁTUM *</label></div></div><div class="space-y-6" data-v-09ecb0b8><h3 class="text-lg font-bold text-primary font-shoulders" data-v-09ecb0b8>FIZIKAI ADATOK</h3><div class="w-full" data-v-09ecb0b8><input type="number" placeholder="TESTSÚLY (KG) *" id="weight"${ssrRenderAttr("value", form.value.weight)} required min="30" max="300" step="0.1"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><input type="number" placeholder="TESTMAGASSÁG (CM) *" id="height"${ssrRenderAttr("value", form.value.height)} required min="100" max="250"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8></div><div class="w-full" data-v-09ecb0b8><textarea placeholder="BETEGSÉG (HA VAN)" id="illness" rows="2"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 resize-none focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8>${ssrInterpolate(form.value.illness)}</textarea></div><div class="w-full" data-v-09ecb0b8><textarea placeholder="SÉRÜLÉS (HA VAN)" id="injury" rows="2"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 resize-none focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8>${ssrInterpolate(form.value.injury)}</textarea></div><div class="w-full" data-v-09ecb0b8><select id="trainingFrequency" required${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8><option value="" disabled selected class="bg-black" data-v-09ecb0b8>EDZÉS GYAKORISÁG *</option><option value="hetente-1" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "hetente-1") : ssrLooseEqual(form.value.trainingFrequency, "hetente-1")) ? " selected" : ""}>Hetente 1x</option><option value="hetente-2" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "hetente-2") : ssrLooseEqual(form.value.trainingFrequency, "hetente-2")) ? " selected" : ""}>Hetente 2x</option><option value="hetente-3" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "hetente-3") : ssrLooseEqual(form.value.trainingFrequency, "hetente-3")) ? " selected" : ""}>Hetente 3x</option><option value="hetente-4" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "hetente-4") : ssrLooseEqual(form.value.trainingFrequency, "hetente-4")) ? " selected" : ""}>Hetente 4x</option><option value="hetente-5+" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "hetente-5+") : ssrLooseEqual(form.value.trainingFrequency, "hetente-5+")) ? " selected" : ""}>Hetente 5x vagy több</option><option value="alkalmi" class="bg-black" data-v-09ecb0b8${ssrIncludeBooleanAttr(Array.isArray(form.value.trainingFrequency) ? ssrLooseContain(form.value.trainingFrequency, "alkalmi") : ssrLooseEqual(form.value.trainingFrequency, "alkalmi")) ? " selected" : ""}>Alkalmi</option></select></div><div class="w-full" data-v-09ecb0b8><textarea placeholder="EDZÉS CÉL *" id="trainingGoal" required rows="3"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full py-2 text-white bg-transparent border-b border-gray-600 resize-none focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed" data-v-09ecb0b8>${ssrInterpolate(form.value.trainingGoal)}</textarea></div></div><div class="mt-8 md:col-span-2" data-v-09ecb0b8>`);
      if (!isSent.value) {
        _push(`<div class="text-center" data-v-09ecb0b8><button type="submit"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} aria-label="submit" class="px-[39px] py-[17px] font-extrabold text-xl text-white transition duration-300 bg-primary font-shoulders hover:bg-red-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" data-v-09ecb0b8>${ssrInterpolate(isLoading.value ? "KÜLDÉS..." : "FELIRATKOZÁS")}</button><p class="mt-4 text-xs text-gray-400" data-v-09ecb0b8> A FELIRATKOZÁS GOMBRA KATTINTVA ELFOGADOM AZ ADATVÉDELMI NYILATKOZATOT. </p></div>`);
      } else {
        _push(`<!---->`);
      }
      if (isSent.value) {
        _push(`<div class="p-6 text-center bg-green-900 bg-opacity-50 rounded" data-v-09ecb0b8><p class="text-lg font-semibold text-white" data-v-09ecb0b8> ✓ Sikeres feliratkozás! </p><p class="mt-2 text-white" data-v-09ecb0b8> A kliens adatai sikeresen rögzítésre kerültek. </p></div>`);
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
export {
  feliratkozas as default
};
//# sourceMappingURL=feliratkozas-BeI3p5FR.js.map
