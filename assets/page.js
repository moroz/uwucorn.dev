import { mountUnicornDemo } from "./vendor/demo.js";
import * as palettes from "./vendor/palettes.js";

const byId = (id) => document.getElementById(id);
const copy = JSON.parse(byId("translations").textContent);
const tabs = [...document.querySelectorAll(".tabs [aria-pressed]")];
const touch = window.matchMedia("(pointer: coarse)");
let mode = 0;
let settings;
let isActive = false;

function updateHint() {
  const activeHint = touch.matches ? copy.hintTouch : copy.hint;
  byId("hint").querySelector("span").textContent = isActive
    ? activeHint
    : copy.meet;
}

touch.addEventListener("change", updateHint);

mountUnicornDemo(byId("demo"), {
  messages: copy.demo,
  storageKey: "uwucorn-demo",
  onChange(options, active) {
    settings = options;
    isActive = active;
    updateHint();
    showExample();
  },
});

// Match the demo's preset arrays by identity so hand-edited colors stay literal.
function paletteReference(colors) {
  if (!colors) return null;
  for (const [name, preset] of Object.entries(palettes)) {
    if (name !== "DEFAULT_PALETTE" && preset === colors) return name;
  }
  return null;
}

function showExample() {
  const entries = Object.entries(settings);
  const preset = paletteReference(settings.palette);
  const paletteImport = preset
    ? `import { ${preset} } from "uwucorn/palettes";\n`
    : "";
  const attrs = entries.map(([key, value]) => key + '="' + value + '"');
  const js = entries.map(([key, value]) => {
    const literal =
      key === "palette" && preset ? preset : JSON.stringify(value);
    return `  ${key}: ${literal},`;
  });

  // The element reads its attributes when connected, so set them before append.
  const element = preset
    ? `<script type="module">
  import "uwucorn/element";
  ${paletteImport}
  const trail = document.createElement("uwucorn-trail");
${entries
  .map(([key, value]) => {
    const literal =
      key === "palette" ? preset + '.join(",")' : JSON.stringify(String(value));
    return `  trail.setAttribute("${key}", ${literal});`;
  })
  .join("\n")}
  document.body.append(trail);
</script>`
    : `<script type="module">
  import "uwucorn/element";
</script>

<uwucorn-trail ${attrs.join(" ")}></uwucorn-trail>`;

  byId("snippet").textContent = [
    `import { mountUnicornTrail } from "uwucorn";
${paletteImport}
const trail = mountUnicornTrail({
${js.join("\n")}
});`,
    element,
    `<script
  src="https://cdn.jsdelivr.net/npm/uwucorn/dist/uwucorn.global.js"
  data-auto-mount
  data-${attrs.join("\n  data-")}
></script>`,
  ][mode];
  byId("setup").querySelector("p").textContent = copy.instructions[mode];
}

tabs.forEach((tab, index) => {
  tab.onclick = () => {
    mode = index;
    tabs.forEach((item) => item.setAttribute("aria-pressed", item === tab));
    showExample();
  };
});

function notify(button, message) {
  button.dataset.note = message;
  clearTimeout(button.timer);
  button.timer = setTimeout(() => delete button.dataset.note, 1700);
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.onclick = async () => {
    const code = byId(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(code.textContent);
      notify(button, copy.copied);
    } catch {
      window.getSelection().selectAllChildren(code);
      notify(button, copy.manual);
    }
  };
}
