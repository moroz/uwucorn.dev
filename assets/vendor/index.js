import { r as renderUnicornIconMarkup, m as mountUnicornTrail, d as TOGGLE_BUTTON_STYLES, b as resolveGait } from "./trail-BmOhwmdi.js";
import { D, G, T, c, a } from "./trail-BmOhwmdi.js";
import { DEFAULT_PALETTE } from "./palettes.js";
function bindToggleButton(button, trail, options = {}) {
  const {
    iconSize = 28,
    label = "Unicorn cursor trail",
    titleOn = "Hide unicorn and glitter",
    titleOff = "Show unicorn and glitter",
    hideWhenUnavailable = true,
    hiddenTarget = button
  } = options;
  button.setAttribute("aria-label", label);
  let renderedEnabled = null;
  const sync = () => {
    const enabled = trail.isEnabled();
    const available = trail.isAvailable();
    button.setAttribute("aria-pressed", String(enabled));
    button.title = enabled ? titleOn : titleOff;
    if (hideWhenUnavailable) {
      hiddenTarget.hidden = !available;
    }
    if (renderedEnabled !== enabled) {
      renderedEnabled = enabled;
      button.innerHTML = renderUnicornIconMarkup({ enabled, size: iconSize });
    }
  };
  const onClick = () => {
    trail.toggle();
  };
  button.addEventListener("click", onClick);
  const unsubscribe = trail.subscribe(sync);
  sync();
  return () => {
    button.removeEventListener("click", onClick);
    unsubscribe();
  };
}
function createUnicornToggle(options = {}) {
  if (typeof document === "undefined") {
    throw new Error(
      "createUnicornToggle() requires a browser DOM environment."
    );
  }
  const {
    target,
    controller: externalController,
    iconSize,
    label,
    titleOn,
    titleOff,
    hideWhenUnavailable,
    className,
    styled = true,
    ...trailOptions
  } = options;
  const ownsController = !externalController;
  const resolvedTrailOptions = {
    storageKey: "uwucorn",
    ...trailOptions
  };
  const trail = externalController ?? mountUnicornTrail(resolvedTrailOptions);
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("data-uwucorn-toggle", "");
  if (className) {
    button.className = className;
  }
  if (styled) {
    Object.assign(button.style, {
      display: "inline-grid",
      placeItems: "center",
      width: "44px",
      height: "44px",
      padding: "0",
      border: "0",
      background: "transparent",
      color: "inherit",
      cursor: "pointer"
    });
  }
  const unbind = bindToggleButton(button, trail, {
    iconSize,
    label,
    titleOn,
    titleOff,
    hideWhenUnavailable
  });
  if (target) {
    target.appendChild(button);
  }
  let destroyed = false;
  return {
    element: button,
    trail,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      unbind();
      if (target && button.parentElement === target) {
        button.remove();
      }
      if (ownsController) {
        trail.destroy();
      }
    }
  };
}
function parseNumberAttr(el, name) {
  const raw = el.getAttribute(name);
  if (raw === null || raw.trim() === "") return void 0;
  const num = Number(raw);
  return Number.isFinite(num) ? num : void 0;
}
function parseBoolAttr(el, positiveAttr, negativeAttr) {
  if (negativeAttr && el.hasAttribute(negativeAttr)) return false;
  const raw = el.getAttribute(positiveAttr);
  if (raw === null) return void 0;
  if (raw === "" || raw === "true" || raw === "1") return true;
  if (raw === "false" || raw === "0") return false;
  return void 0;
}
function parseTrailOptionsFromElement(el, defaultStorageKey = false, prefix = "") {
  const attr = (name) => `${prefix}${name}`;
  const options = {};
  const gaitRaw = el.getAttribute(attr("gait"));
  if (gaitRaw !== null) options.gait = resolveGait(gaitRaw);
  const rainbow = parseBoolAttr(el, attr("rainbow"), attr("no-rainbow"));
  if (rainbow !== void 0) options.rainbow = rainbow;
  const zIndex = el.getAttribute(attr("z-index"));
  if (zIndex !== null && zIndex.trim() !== "") {
    const asNumber = Number(zIndex);
    options.zIndex = Number.isFinite(asNumber) ? asNumber : zIndex;
  }
  const scale = parseNumberAttr(el, attr("scale"));
  if (scale !== void 0) options.scale = scale;
  const paletteRaw = el.getAttribute(attr("palette"));
  if (paletteRaw !== null && paletteRaw.trim() !== "") {
    const colors = paletteRaw.split(",").map((part) => part.trim()).filter(Boolean);
    if (colors.length > 0) options.palette = colors;
  }
  const glitter = parseBoolAttr(el, attr("glitter"), attr("no-glitter"));
  if (glitter !== void 0) options.glitter = glitter;
  const touch = parseBoolAttr(el, attr("touch"), attr("no-touch"));
  if (touch !== void 0) options.touch = touch;
  const persistPile = parseBoolAttr(
    el,
    attr("persist-pile"),
    attr("no-persist-pile")
  );
  if (persistPile !== void 0) options.persistPile = persistPile;
  const maxActive = parseNumberAttr(el, attr("max-active-particles"));
  if (maxActive !== void 0) options.maxActiveParticles = maxActive;
  const maxSettled = parseNumberAttr(el, attr("max-settled-flakes"));
  if (maxSettled !== void 0) options.maxSettledFlakes = maxSettled;
  const maxPileHeight = parseNumberAttr(el, attr("max-pile-height"));
  if (maxPileHeight !== void 0) options.maxPileHeight = maxPileHeight;
  const gallopDuration = parseNumberAttr(el, attr("gallop-duration"));
  if (gallopDuration !== void 0) options.gallopDuration = gallopDuration;
  const followOffsetY = parseNumberAttr(el, attr("follow-offset-y"));
  if (followOffsetY !== void 0) options.followOffsetY = followOffsetY;
  const idleRaw = el.getAttribute(attr("idle-fade-delay"));
  if (idleRaw !== null && idleRaw.trim() !== "") {
    if (idleRaw.trim().toLowerCase() === "infinity") {
      options.idleFadeDelay = Infinity;
    } else {
      const parsed = Number(idleRaw);
      if (Number.isFinite(parsed)) options.idleFadeDelay = parsed;
    }
  }
  const mediaQuery = el.getAttribute(attr("media-query"));
  if (mediaQuery !== null) {
    options.mediaQuery = mediaQuery === "false" ? false : mediaQuery;
  }
  const respectReducedMotion = parseBoolAttr(
    el,
    attr("respect-reduced-motion")
  );
  if (respectReducedMotion !== void 0) {
    options.respectReducedMotion = respectReducedMotion;
  }
  const storageKey = el.getAttribute(attr("storage-key"));
  if (storageKey !== null) {
    options.storageKey = storageKey === "false" || storageKey === "" ? false : storageKey;
  } else if (defaultStorageKey !== false) {
    options.storageKey = defaultStorageKey;
  }
  if (el.hasAttribute(attr("disabled"))) {
    options.enabled = false;
  }
  return options;
}
const BaseElement = typeof HTMLElement !== "undefined" ? HTMLElement : class {
};
class UwucornElementBase extends BaseElement {
  _controller = null;
  get controller() {
    return this._controller;
  }
  get isEnabled() {
    return this._controller?.isEnabled() ?? false;
  }
  get isAvailable() {
    return this._controller?.isAvailable() ?? false;
  }
  get isRunning() {
    return this._controller?.isRunning() ?? false;
  }
  enable() {
    this._controller?.enable();
  }
  disable() {
    this._controller?.disable();
  }
  toggle() {
    return this._controller?.toggle() ?? false;
  }
  clearPile() {
    this._controller?.clearPile();
  }
}
class UwucornTrailElement extends UwucornElementBase {
  connectedCallback() {
    if (this._controller) return;
    const options = parseTrailOptionsFromElement(this, false);
    this._controller = mountUnicornTrail({
      ...options,
      onEnabledChange: (enabled) => {
        this.dispatchEvent(
          new CustomEvent("uwucorn-toggle", {
            detail: { enabled },
            bubbles: true
          })
        );
      },
      onRunningChange: (running) => {
        this.dispatchEvent(
          new CustomEvent("uwucorn-running", {
            detail: { running },
            bubbles: true
          })
        );
      },
      onAvailableChange: (available) => {
        this.dispatchEvent(
          new CustomEvent("uwucorn-available", {
            detail: { available },
            bubbles: true
          })
        );
      }
    });
  }
  disconnectedCallback() {
    this._controller?.destroy();
    this._controller = null;
  }
}
class UwucornToggleElement extends UwucornElementBase {
  _ownsController = false;
  _unbind = null;
  _button = null;
  connectedCallback() {
    if (this._controller) return;
    const shadow = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    if (!this._button) {
      shadow.innerHTML = "";
      const style = document.createElement("style");
      style.textContent = TOGGLE_BUTTON_STYLES;
      const button = document.createElement("button");
      button.type = "button";
      button.part.add("button");
      shadow.appendChild(style);
      shadow.appendChild(button);
      this._button = button;
    }
    const forId = this.getAttribute("for");
    const linked = forId ? document.getElementById(forId) : null;
    if (linked && linked instanceof UwucornTrailElement && linked.controller) {
      this._controller = linked.controller;
      this._ownsController = false;
    } else {
      const options = parseTrailOptionsFromElement(this, "uwucorn");
      this._controller = mountUnicornTrail({
        ...options,
        onEnabledChange: (enabled) => {
          this.dispatchEvent(
            new CustomEvent("uwucorn-toggle", {
              detail: { enabled },
              bubbles: true
            })
          );
        }
      });
      this._ownsController = true;
    }
    this._unbind = bindToggleButton(this._button, this._controller, {
      iconSize: parseNumberAttr(this, "icon-size"),
      label: this.getAttribute("label") ?? void 0,
      titleOn: this.getAttribute("title-on") ?? void 0,
      titleOff: this.getAttribute("title-off") ?? void 0,
      hideWhenUnavailable: !this.hasAttribute("always-show"),
      hiddenTarget: this
    });
  }
  disconnectedCallback() {
    this._unbind?.();
    this._unbind = null;
    if (this._ownsController) {
      this._controller?.destroy();
    }
    this._controller = null;
    this._ownsController = false;
  }
}
function defineUwucornElements(options = {}) {
  if (typeof customElements === "undefined") return;
  const trailTag = options.trailTag ?? "uwucorn-trail";
  const toggleTag = options.toggleTag ?? "uwucorn-toggle";
  if (!customElements.get(trailTag)) {
    customElements.define(trailTag, UwucornTrailElement);
  }
  if (!customElements.get(toggleTag)) {
    customElements.define(toggleTag, UwucornToggleElement);
  }
}
export {
  D as DEFAULT_MEDIA_QUERY,
  DEFAULT_PALETTE,
  G as GALLOPING_UNICORN_SVG,
  T as TRAIL_OVERLAY_STYLES,
  UwucornToggleElement,
  UwucornTrailElement,
  c as createUnicornIcon,
  createUnicornToggle,
  defineUwucornElements,
  mountUnicornTrail,
  renderUnicornIconMarkup,
  a as resetPersistedPile
};
