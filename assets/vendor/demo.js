import { m as mountUnicornTrail, b as resolveGait } from "./trail-BmOhwmdi.js";
import { CONFETTI, GOLD_AND_AMBER, CYBER_NEON, PRIDE, ORIGINAL_PRIDE, PHILADELPHIA_PRIDE, PROGRESS_PRIDE, INTERSEX_INCLUSIVE_PROGRESS, TRANSGENDER, ABROSEXUAL, ACEFLUX, ACHILLEAN, AGENDER, AROACE, AROMANTIC, ASEXUAL, BEAR, BIGENDER, BISEXUAL, DEMIBOY, DEMIGIRL, DEMIROMANTIC, DEMISEXUAL, GAY_MEN, GENDERFLUID, GENDERFLUX, GENDERQUEER, GRAYROMANTIC, GRAYSEXUAL, INTERSEX, LEATHER, LESBIAN, MAVERIQUE, NONBINARY, OMNISEXUAL, PANGENDER, PANSEXUAL, POLYAMORY, POLYAMORY_1995, POLYSEXUAL, QUEER, SAPPHIC, TRANSFEMININE, TRANSMASCULINE, XENOGENDER } from "./palettes.js";
const markup = '<div class="panel controls"><label >Unicorn<input type="checkbox" role="switch" id="enabled" checked /></label><label >Gait<span class="select" ><select id="gait"><option value="auto" selected>Auto</option><option value="walk">Walk</option><option value="trot">Trot</option><option value="canter">Canter</option><option value="gallop">Gallop</option></select></span ></label ><label >Scale <output for="scale" id="value">1.0×</output ><input id="scale" type="range" min=".6" max="2" step=".1" value="1" /></label><label >Rainbow trail<input type="checkbox" role="switch" id="rainbow" /></label><label >Glitter<input type="checkbox" role="switch" id="glitter" checked /></label><div class="picker"><label for="palette">Glitter palette</label><button type="button" class="select" id="palette" aria-expanded="false" aria-controls="menu" aria-haspopup="dialog" ></button><div id="menu" role="dialog" aria-label="Glitter palettes" hidden><input id="search" type="text" role="combobox" aria-expanded="true" aria-controls="choices" aria-autocomplete="list" aria-label="Search palettes" placeholder="Search palettes or flags…" autocomplete="off" /><div id="choices" role="listbox" aria-label="Palettes"></div><div id="empty" role="status" hidden>No matching palettes</div></div></div><div class="colors"> Edit colors <div id="swatches"></div></div><button type="button" id="clear"><svg viewBox="0 0 24 24"><path d="m14 11 7-8m-11 7 5 4-4 7-9-7ZM5 16l3-2m0 5 2-3" /></svg >Clear pile </button></div><p id="status" role="status"></p>';
const styles = ':host {\n  display: block;\n  container-type: inline-size;\n  color-scheme: light;\n  --ink: #241e2c;\n  --pink: #ff94c9;\n  color: var(--ink);\n  font:\n    500 16px DM,\n    system-ui,\n    sans-serif;\n}\n* {\n  box-sizing: border-box;\n}\n.panel,\nbutton {\n  border: 2px solid var(--ink);\n  background: white;\n}\n.panel {\n  border-radius: 21px;\n  box-shadow: 4px 5px var(--ink);\n}\nbutton {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  cursor: pointer;\n  position: relative;\n}\nbutton:active {\n  translate: 2px 2px;\n}\nsvg {\n  width: 22px;\n  height: 22px;\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 2;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n#status {\n  text-align: center;\n  margin: 22px 0 0;\n  color: #564e62;\n  line-height: 1.6;\n}\n[data-note]:after {\n  content: attr(data-note);\n  position: absolute;\n  bottom: 110%;\n  right: 0;\n  background: var(--ink);\n  color: white;\n  padding: 6px 12px;\n  border-radius: 10px;\n  font-size: 14px;\n  white-space: nowrap;\n}\n\n.controls {\n  display: grid;\n  grid-template-columns: 0.8fr minmax(245px, 1.55fr) minmax(0, 2fr) minmax(\n      140px,\n      1fr\n    );\n  padding: 29px 35px;\n  align-items: center;\n  justify-content: space-between;\n  gap: 30px;\n}\n.picker,\n.colors,\nlabel {\n  font-weight: 750;\n  display: grid;\n  align-items: center;\n  gap: 12px;\n  line-height: 22px;\n}\nlabel:has(output) {\n  grid-template-columns: 1fr auto;\n  width: 100%;\n}\noutput {\n  color: #7144aa;\n  font-size: 14px;\n}\ninput,\nselect {\n  margin: 0;\n  cursor: pointer;\n  appearance: none;\n}\ninput[type="checkbox"] {\n  background: #e8e4ed;\n  border: 2px solid;\n  border-radius: 25px;\n  width: 62px;\n  height: 34px;\n  margin: 4px 0;\n  color: inherit;\n  padding: 3px;\n}\ninput:checked {\n  background: var(--pink);\n}\ninput[type="checkbox"]:before {\n  display: block;\n  content: "";\n  border-radius: 50%;\n  border: 2px solid;\n  width: 20px;\n  height: 20px;\n  background: white;\n}\ninput:checked:before {\n  margin-left: auto;\n}\ninput[type="range"] {\n  grid-column: span 2;\n  width: 100%;\n  height: 10px;\n  margin: 16px 0;\n  background: linear-gradient(\n    to right,\n    #b698ff var(--percent),\n    #f0ebfb var(--percent)\n  );\n  border: 2px solid;\n  border-radius: 9px;\n  color: inherit;\n}\ninput::-webkit-slider-thumb {\n  appearance: none;\n  background: #bb9bff;\n  border: 2px solid var(--ink);\n  width: 23px;\n  height: 23px;\n  border-radius: 50%;\n}\ninput::-moz-range-thumb {\n  background: #bb9bff;\n  border: 2px solid var(--ink);\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n}\n.select {\n  min-width: 0;\n  position: relative;\n}\n#palette,\nselect,\n#clear {\n  justify-content: center;\n  font:\n    700 15px DM,\n    system-ui,\n    sans-serif;\n  height: 42px;\n  border-radius: 11px;\n  color: inherit;\n}\nselect {\n  border: 2px solid;\n  background: white;\n  width: 100%;\n  padding: 0 30px 0 12px;\n}\n.select:after {\n  position: absolute;\n  content: "";\n  pointer-events: none;\n}\n.colors {\n  min-width: 0;\n  grid-template-columns: minmax(0, 1fr);\n}\n#swatches {\n  min-width: 0;\n  display: flex;\n  gap: 3px;\n  align-items: center;\n  height: 42px;\n}\ninput[type="color"] {\n  flex: 1;\n  min-width: 0;\n  max-width: 42px;\n  height: 34px;\n  padding: 0;\n  border: 2px solid;\n  border-radius: 8px;\n  overflow: hidden;\n  color: inherit;\n}\ninput::-webkit-color-swatch-wrapper {\n  padding: 0;\n}\ninput::-webkit-color-swatch {\n  border: none;\n}\ninput::-moz-color-swatch {\n  border: none;\n}\n.select:after {\n  border: solid;\n  border-width: 0 2px 2px 0;\n  right: 15px;\n  top: 15px;\n  width: 7px;\n  height: 7px;\n  transform: rotate(45deg);\n}\n#clear {\n  justify-content: center;\n  padding: 0 8px;\n  box-shadow: 2px 2px var(--ink);\n  margin-top: 32px;\n  background: #fff2b6;\n}\n#clear:hover {\n  background: #ffdf80;\n}\n@container (max-width: 970px) {\n  .controls {\n    padding: 24px;\n    gap: 16px;\n  }\n}\n@container (min-width: 791px) and (max-width: 970px) {\n  #swatches:has(:nth-child(11)) {\n    display: grid;\n    grid-template-columns: repeat(7, 1fr);\n    height: auto;\n  }\n  #swatches:has(:nth-child(11)) input {\n    width: 100%;\n    height: 24px;\n  }\n}\n@container (max-width: 790px) {\n  .controls {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 22px;\n  }\n  #clear {\n    justify-content: center;\n    padding: 0 8px;\n  }\n}\n@container (max-width: 550px) {\n  .controls {\n    padding: 18px;\n    gap: 18px 12px;\n  }\n  .colors,\n  label {\n    font-size: 14px;\n    gap: 6px;\n  }\n  .colors,\n  label:has(output),\n  .picker {\n    grid-column: span 2;\n  }\n  label:has(#rainbow) {\n    grid-area: 1/2;\n  }\n  label:has(#glitter) {\n    grid-area: 2/1;\n  }\n  #clear {\n    grid-column: span 2;\n    margin: 0;\n  }\n}\n.picker {\n  position: relative;\n  min-width: 0;\n  grid-template-columns: minmax(0, 1fr);\n}\n#palette {\n  justify-content: flex-start;\n  padding: 0 31px 0 10px;\n  gap: 9px;\n}\n#palette > span:last-child {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.strip {\n  display: flex;\n  flex: none;\n  width: 40px;\n  height: 21px;\n  border-radius: 6px;\n  border: 1px solid #241e2c70;\n  overflow: hidden;\n}\n.strip span {\n  flex: 1;\n}\n#menu:not([hidden]) {\n  position: absolute;\n  top: calc(100% + 6px);\n  left: 0;\n  z-index: 5;\n  display: flex;\n  flex-direction: column;\n  width: min(340px, 100vw - 54px);\n  border: 2px solid;\n  border-radius: 15px;\n  background: white;\n  box-shadow: 3px 4px var(--ink);\n  padding: 7px;\n  font-size: 15px;\n}\n#menu.above:not([hidden]) {\n  top: auto;\n  bottom: 48px;\n}\n#search {\n  background: #f6f2ff;\n  color: inherit;\n  font: inherit;\n  font-weight: 550;\n  padding: 9px 10px;\n  border: 1px solid #d5caed;\n  border-radius: 9px;\n  cursor: text;\n  margin: 2px 2px 6px;\n  min-width: 0;\n}\n#search:focus {\n  outline: 2px solid #7945ce;\n}\n#choices {\n  overflow: auto;\n  overscroll-behavior: contain;\n}\n#empty {\n  padding: 12px;\n  color: #564e62;\n}\n[role="option"]:not([hidden]) {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px;\n  border-radius: 9px;\n  font-weight: 700;\n  cursor: pointer;\n  line-height: 1.3;\n}\n[role="option"] .strip {\n  height: 29px;\n  width: 62px;\n}\n[role="option"] small {\n  display: block;\n  font-weight: 500;\n  color: #564e62;\n  margin-top: 1px;\n}\n[role="option"][aria-selected="true"]::after {\n  content: "✓";\n  margin-left: auto;\n  color: #6635ae;\n  font-weight: 900;\n}\n[role="option"].active {\n  background: #eee8ff;\n}\n[role="option"]:hover {\n  background: #ffe5f2;\n}\n@container (max-width:790px) {\n  #menu:not([hidden]) {\n    left: auto;\n    right: 0;\n  }\n}\n@container (max-width:550px) {\n  #menu:not([hidden]) {\n    left: -10px;\n    right: auto;\n    width: calc(100% + 20px);\n  }\n}\n';
const PRESETS = [
  { id: "CONFETTI", name: "Confetti", colors: CONFETTI },
  { id: "GOLD_AND_AMBER", name: "Gold & Amber", colors: GOLD_AND_AMBER },
  { id: "CYBER_NEON", name: "Cyber Neon", colors: CYBER_NEON },
  { id: "PRIDE", name: "Pride", nickname: "Pride & Pixels", colors: PRIDE },
  { id: "ORIGINAL_PRIDE", name: "Original Pride", nickname: "Disco Mode ’78", colors: ORIGINAL_PRIDE },
  { id: "PHILADELPHIA_PRIDE", name: "Philadelphia Pride", nickname: "Philly Cheesequake", colors: PHILADELPHIA_PRIDE },
  { id: "PROGRESS_PRIDE", name: "Progress Pride", nickname: "Progress Bar", colors: PROGRESS_PRIDE },
  { id: "INTERSEX_INCLUSIVE_PROGRESS", name: "Intersex-Inclusive Progress", nickname: "Progress Bar + DLC", colors: INTERSEX_INCLUSIVE_PROGRESS },
  { id: "TRANSGENDER", name: "Transgender", nickname: "Cotton Candy.exe", colors: TRANSGENDER },
  { id: "ABROSEXUAL", name: "Abrosexual", nickname: "Melon Drama", colors: ABROSEXUAL },
  { id: "ACEFLUX", name: "Aceflux", nickname: "Jam Session 404", colors: ACEFLUX },
  { id: "ACHILLEAN", name: "Achillean", nickname: "Heel Yeah!", colors: ACHILLEAN },
  { id: "AGENDER", name: "Agender", nickname: "Gender Not Found", colors: AGENDER },
  { id: "AROACE", name: "Aroace", nickname: "Sunset Overdrive", colors: AROACE },
  { id: "AROMANTIC", name: "Aromantic", nickname: "Aro Dynamic", colors: AROMANTIC },
  { id: "ASEXUAL", name: "Asexual", nickname: "Garlic Bread Club", colors: ASEXUAL },
  { id: "BEAR", name: "Bear", nickname: "Bearista Blend", colors: BEAR },
  { id: "BIGENDER", name: "Bigender", nickname: "Double Feature", colors: BIGENDER },
  { id: "BISEXUAL", name: "Bisexual", nickname: "Bi-Fi Connected", colors: BISEXUAL },
  { id: "DEMIBOY", name: "Demiboy", nickname: "Blue Screen of Floof", colors: DEMIBOY },
  { id: "DEMIGIRL", name: "Demigirl", nickname: "Pink Screen of Floof", colors: DEMIGIRL },
  { id: "DEMIROMANTIC", name: "Demiromantic", nickname: "Slow Burn.exe", colors: DEMIROMANTIC },
  { id: "DEMISEXUAL", name: "Demisexual", nickname: "Slow Cooker Mode", colors: DEMISEXUAL },
  { id: "GAY_MEN", name: "Gay Men", nickname: "Mint Condition", colors: GAY_MEN },
  { id: "GENDERFLUID", name: "Genderfluid", nickname: "Liquid Assets", colors: GENDERFLUID },
  { id: "GENDERFLUX", name: "Genderflux", nickname: "Flux Capacitor", colors: GENDERFLUX },
  { id: "GENDERQUEER", name: "Genderqueer", nickname: "Lavender & Order", colors: GENDERQUEER },
  { id: "GRAYROMANTIC", name: "Grayromantic", nickname: "Foggy McFogface", colors: GRAYROMANTIC },
  { id: "GRAYSEXUAL", name: "Graysexual", nickname: "Earl Gray Area", colors: GRAYSEXUAL },
  { id: "INTERSEX", name: "Intersex", nickname: "Lord of the Ring", colors: INTERSEX },
  { id: "LEATHER", name: "Leather", nickname: "Jacket Required", colors: LEATHER },
  { id: "LESBIAN", name: "Lesbian", nickname: "Sapphic Sunset.gif", colors: LESBIAN },
  { id: "MAVERIQUE", name: "Maverique", nickname: "Mango Rogue", colors: MAVERIQUE },
  { id: "NONBINARY", name: "Nonbinary", nickname: "Ternary Operator", colors: NONBINARY },
  { id: "OMNISEXUAL", name: "Omnisexual", nickname: "Omni Nom Nom", colors: OMNISEXUAL },
  { id: "PANGENDER", name: "Pangender", nickname: "Pastel Buffet", colors: PANGENDER },
  { id: "PANSEXUAL", name: "Pansexual", nickname: "Pan-tastic", colors: PANSEXUAL },
  { id: "POLYAMORY", name: "Polyamory", nickname: "Shared Calendar", colors: POLYAMORY },
  { id: "POLYAMORY_1995", name: "Polyamory (1995)", nickname: "Windows Pi ’95", colors: POLYAMORY_1995 },
  { id: "POLYSEXUAL", name: "Polysexual", nickname: "Polly Wants RGB", colors: POLYSEXUAL },
  { id: "QUEER", name: "Queer", nickname: "Queerly Beloved", colors: QUEER },
  { id: "SAPPHIC", name: "Sapphic", nickname: "Violet Tendencies", colors: SAPPHIC },
  { id: "TRANSFEMININE", name: "Transfeminine", nickname: "Blush Rush", colors: TRANSFEMININE },
  { id: "TRANSMASCULINE", name: "Transmasculine", nickname: "Blue Raspberry Pi", colors: TRANSMASCULINE },
  { id: "XENOGENDER", name: "Xenogender", nickname: "Area 51 Flavors", colors: XENOGENDER }
];
function preview(colors) {
  const strip = document.createElement("span");
  strip.className = "strip";
  strip.setAttribute("aria-hidden", "true");
  for (const color of colors) {
    const band = document.createElement("span");
    band.style.backgroundColor = color;
    strip.append(band);
  }
  return strip;
}
function createPalettePicker(root, t, onSelect) {
  const picker = root.querySelector(".picker");
  const button = root.querySelector("#palette");
  const menu = root.querySelector("#menu");
  const search = root.querySelector("#search");
  const list = root.querySelector("#choices");
  const empty = root.querySelector("#empty");
  const customPreset = {
    id: "CUSTOM",
    name: "Custom",
    colors: CONFETTI
  };
  const items = [...PRESETS, customPreset];
  const byId = new Map(items.map((item) => [item.id, item]));
  let selectedId = "CONFETTI";
  let active = 0;
  let matches = [];
  const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  const rows = items.map((item, index) => {
    const row = document.createElement("div");
    row.id = "choice-" + index;
    row.setAttribute("role", "option");
    row.dataset.id = item.id;
    const text = document.createElement("span");
    text.textContent = t(item.nickname ?? item.name);
    if (item.nickname) {
      const flag = document.createElement("small");
      flag.textContent = t(item.name);
      text.append(flag);
    }
    row.dataset.search = normalize(
      [
        item.id,
        item.name,
        item.nickname ?? "",
        t(item.name),
        t(item.nickname ?? item.name)
      ].join(" ")
    );
    row.append(preview(item.colors), text);
    row.onclick = () => {
      select(item.id);
      close();
      onSelect();
    };
    list.append(row);
    return row;
  });
  function select(id) {
    selectedId = id;
    const item = byId.get(id);
    const title = document.createElement("span");
    title.textContent = t(item.nickname ?? item.name);
    button.replaceChildren(preview(item.colors), title);
    button.title = item.nickname ? t(item.nickname) + " · " + t(item.name) : t(item.name);
    button.setAttribute(
      "aria-label",
      t("Glitter palette") + ": " + button.title
    );
    for (const row of rows) {
      row.setAttribute("aria-selected", String(row.dataset.id === id));
    }
  }
  function highlight(index) {
    matches[active]?.classList.remove("active");
    active = index;
    const row = matches[index];
    if (!row) {
      search.removeAttribute("aria-activedescendant");
      return;
    }
    row.classList.add("active");
    search.setAttribute("aria-activedescendant", row.id);
    row.scrollIntoView({ block: "nearest" });
  }
  function filter() {
    const query = normalize(search.value.trim());
    matches[active]?.classList.remove("active");
    matches = rows.filter((row) => {
      row.hidden = !row.dataset.search.includes(query);
      return !row.hidden;
    });
    empty.hidden = matches.length > 0;
    highlight(
      query ? 0 : matches.findIndex((row) => row.dataset.id === selectedId)
    );
  }
  function close(restoreFocus = true) {
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
    if (restoreFocus) button.focus({ preventScroll: true });
  }
  button.onclick = () => {
    if (!menu.hidden) return close();
    const rect = button.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom;
    const above = rect.top;
    const flip = below < 350 && above > below;
    menu.classList.toggle("above", flip);
    menu.style.maxHeight = Math.max(150, Math.min(360, (flip ? above : below) - 16)) + "px";
    menu.hidden = false;
    button.setAttribute("aria-expanded", "true");
    search.value = "";
    search.focus({ preventScroll: true });
    filter();
  };
  button.onkeydown = (event) => {
    if (event.key === "Escape" && !menu.hidden) close();
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      button.click();
    }
  };
  search.oninput = filter;
  search.onkeydown = (event) => {
    switch (event.key) {
      case "Escape":
        close();
        break;
      case "Enter":
        matches[active]?.click();
        break;
      case "ArrowDown":
        highlight(Math.min(active + 1, matches.length - 1));
        break;
      case "ArrowUp":
        highlight(Math.max(0, active - 1));
        break;
      default:
        return;
    }
    event.preventDefault();
  };
  list.onmousedown = (event) => event.preventDefault();
  picker.addEventListener("focusout", (event) => {
    if (!picker.contains(event.relatedTarget)) close(false);
  });
  const dismiss = (event) => {
    if (!menu.hidden && !event.composedPath().includes(picker)) close(false);
  };
  document.addEventListener("pointerdown", dismiss, true);
  select(selectedId);
  return {
    get value() {
      return selectedId;
    },
    get colors() {
      return byId.get(selectedId).colors;
    },
    setCustom(bands) {
      byId.get("CUSTOM").colors = bands;
      rows.at(-1).firstElementChild.replaceWith(preview(bands));
      select("CUSTOM");
    },
    destroy() {
      document.removeEventListener("pointerdown", dismiss, true);
    }
  };
}
function mountUnicornDemo(target, options = {}) {
  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>${styles}</style>${markup}`;
  const t = (text) => options.messages?.[text] ?? text;
  if (options.messages) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement?.tagName === "STYLE") continue;
      const label = node.textContent?.trim();
      if (label) node.textContent = t(label);
    }
    for (const element of root.querySelectorAll(
      "[aria-label], [placeholder]"
    )) {
      for (const attr of ["aria-label", "placeholder"]) {
        const value = element.getAttribute(attr);
        if (value) element.setAttribute(attr, t(value));
      }
    }
  }
  target.appendChild(host);
  const get = (id) => root.getElementById(id);
  const enabled = get("enabled");
  const gait = get("gait");
  const scale = get("scale");
  const rainbow = get("rainbow");
  const glitter = get("glitter");
  const swatches = get("swatches");
  const clear = get("clear");
  const touch = window.matchMedia("(pointer: coarse)");
  const palette = createPalettePicker(root, t, () => {
    showColors();
    rebuild();
  });
  let trail;
  let timer;
  function settings() {
    const result = { scale: scale.valueAsNumber };
    if (palette.value !== "CONFETTI") result.palette = palette.colors;
    if (!glitter.checked) result.glitter = false;
    if (gait.value !== "auto") result.gait = resolveGait(gait.value);
    if (rainbow.checked) result.rainbow = true;
    return result;
  }
  function statusMessage(available) {
    if (!available) return "Reduced motion is on. The trail is paused.";
    if (!enabled.checked) return "Turn on the unicorn to try the trail.";
    if (touch.matches) {
      if (!glitter.checked) {
        return "Tap or drag to try the unicorn without glitter.";
      }
      return "Tap or drag along the bottom edge to kick up the glitter pile.";
    }
    if (!glitter.checked) {
      return "Move your cursor to try the unicorn without glitter.";
    }
    return "Move your cursor along the bottom edge to kick up the glitter pile.";
  }
  function updateStatus() {
    if (!trail) return;
    const available = trail.isAvailable();
    const active = available && enabled.checked;
    get("status").textContent = t(statusMessage(available));
    options.onChange?.(settings(), active);
  }
  function rebuild() {
    trail?.destroy();
    trail = mountUnicornTrail({
      ...settings(),
      enabled: enabled.checked,
      mediaQuery: false,
      storageKey: options.storageKey,
      onAvailableChange: updateStatus
    });
    enabled.checked = trail.isEnabled();
    get("value").value = scale.valueAsNumber.toFixed(1) + "×";
    scale.style.setProperty(
      "--percent",
      (scale.valueAsNumber - Number(scale.min)) / (Number(scale.max) - Number(scale.min)) * 100 + "%"
    );
    updateStatus();
  }
  function showColors() {
    swatches.replaceChildren();
    palette.colors.forEach((color, i) => {
      const input = document.createElement("input");
      input.type = "color";
      input.value = color;
      input.setAttribute("aria-label", t("Glitter color") + " " + (i + 1));
      swatches.append(input);
    });
  }
  swatches.oninput = () => {
    palette.setCustom(
      Array.from(swatches.querySelectorAll("input"), (el) => el.value)
    );
    rebuild();
  };
  enabled.onchange = () => {
    if (enabled.checked) trail?.enable();
    else trail?.disable();
    updateStatus();
  };
  scale.addEventListener("input", rebuild);
  gait.addEventListener("change", rebuild);
  rainbow.addEventListener("change", rebuild);
  glitter.addEventListener("change", rebuild);
  clear.onclick = () => {
    trail?.clearPile();
    clear.dataset.note = t("Pile cleared");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => delete clear.dataset.note, 1700);
  };
  touch.addEventListener("change", updateStatus);
  showColors();
  rebuild();
  return {
    destroy() {
      touch.removeEventListener("change", updateStatus);
      window.clearTimeout(timer);
      trail?.destroy();
      trail = void 0;
      palette.destroy();
      host.remove();
    }
  };
}
export {
  mountUnicornDemo
};
