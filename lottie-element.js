/**
 * <lottie-element> — now with `preload` support.
 *
 * preload  "auto" | "true" | "metadata" | "none"      default: "auto"
 *   auto/true/metadata -> fetch + parse the JSON up front, build from
 *                         in-memory animationData (no fetch delay on play)
 *   none               -> defer fetching the JSON until the animation is
 *                         actually about to play (autoplay / trigger fires)
 */
(function () {
  const LOTTIE_CDN =
    "https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.12.2/lottie.min.js";

  let lottieLoadPromise = null;

  function ensureLottieLib() {
    if (window.lottie) return Promise.resolve(window.lottie);
    if (lottieLoadPromise) return lottieLoadPromise;
    lottieLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = LOTTIE_CDN;
      script.async = true;
      script.onload = () => resolve(window.lottie);
      script.onerror = () =>
        reject(new Error("lottie-element: failed to load lottie-web from CDN"));
      document.head.appendChild(script);
    });
    return lottieLoadPromise;
  }

  function toBool(val, fallback) {
    if (val === null || val === undefined) return fallback;
    return val === "" || val === "true";
  }

  /* ---- shared cache so multiple elements sharing a src fetch once ---- */
  const jsonCache = new Map(); // src -> Promise<animationData>
  function fetchAnimationData(src) {
    if (jsonCache.has(src)) return jsonCache.get(src);
    const p = fetch(src).then((r) => {
      if (!r.ok) throw new Error("lottie-element: fetch failed " + r.status + " for " + src);
      return r.json();
    });
    jsonCache.set(src, p);
    return p;
  }

  class LottieElement extends HTMLElement {
    static get observedAttributes() {
      return ["src", "loop", "autoplay", "reverse", "renderer", "duration", "trigger", "preload"];
    }

    connectedCallback() {
      this.anim = null;
      this._observer = null;
      this._hasPlayedOnce = false;
      this._built = false;
      if (!this.style.display) this.style.display = "block";
      this._init();
    }

    disconnectedCallback() {
      if (this._observer) this._observer.disconnect();
      if (this.anim) this.anim.destroy();
    }

    attributeChangedCallback(name, oldVal, newVal) {
      if (oldVal === newVal || !this.anim) return;
      if (name === "src") {
        this._init();
      } else {
        this._applySettings();
      }
    }

    _preloadMode() {
      const raw = (this.getAttribute("preload") || "auto").toLowerCase();
      if (raw === "none") return "none";
      return "auto";
    }

    async _init() {
      const src = this.getAttribute("src");
      if (!src) {
        console.warn("lottie-element: missing required src attribute", this);
        return;
      }

      const preload = this._preloadMode();
      const triggerMode = this.getAttribute("trigger") || "auto";
      const autoplay = toBool(this.getAttribute("autoplay"), true);

      const willAutostart = triggerMode === "auto" && autoplay;

      try {
        const lottie = await ensureLottieLib();

        let animationData = null;
        if (preload === "auto") {
          animationData = await fetchAnimationData(src);
        } else {
          if (!willAutostart) {
            this._setupDeferredLoad(triggerMode, src);
            return;
          }
        }

        this._build(lottie, src, animationData, triggerMode);
      } catch (err) {
        console.error(err);
      }
    }

    _build(lottie, src, animationData, triggerMode) {
      if (this.anim) {
        this.anim.destroy();
        this.innerHTML = "";
      }

      const renderer = (this.getAttribute("renderer") || "svg").toLowerCase();
      const autoplay = toBool(this.getAttribute("autoplay"), true);
      const loop = toBool(this.getAttribute("loop"), true);

      const config = {
        container: this,
        renderer: renderer === "canvas" ? "canvas" : "svg",
        loop,
        autoplay: triggerMode === "auto" ? autoplay : false,
      };
      if (animationData) config.animationData = animationData;
      else config.path = src;

      this.anim = lottie.loadAnimation(config);
      this._built = true;

      this.anim.addEventListener("DOMLoaded", () => {
        this._applySettings();
        this.dispatchEvent(new CustomEvent("lottie:ready", { detail: { anim: this.anim } }));
        this._setupTrigger(triggerMode);
      });

      this.anim.addEventListener("complete", () => {
        this.dispatchEvent(new CustomEvent("lottie:complete", { detail: { anim: this.anim } }));
      });
    }

    _setupDeferredLoad(mode, src) {
      const buildNow = async () => {
        const lottie = await ensureLottieLib();
        const data = await fetchAnimationData(src);
        this._build(lottie, src, data, mode);
        this._hasPlayedOnce = true;
        this.play();
      };

      if (mode === "viewport") {
        const threshold = parseFloat(this.getAttribute("threshold") || "0.3");
        this._observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this._built) buildNow();
          });
        }, { threshold });
        this._observer.observe(this);
      } else if (mode === "hover") {
        this.addEventListener("mouseenter", () => { if (!this._built) buildNow(); }, { once: true });
      } else if (mode === "click") {
        this.addEventListener("click", () => { if (!this._built) buildNow(); }, { once: true });
      } else {
        this._deferredBuild = buildNow;
      }
    }

    _applySettings() {
      if (!this.anim) return;
      const reverse = toBool(this.getAttribute("reverse"), false);
      this.anim.setDirection(reverse ? -1 : 1);

      const durationAttr = this.getAttribute("duration");
      if (durationAttr) {
        const targetSeconds = parseFloat(durationAttr);
        if (!isNaN(targetSeconds) && targetSeconds > 0) {
          const nativeDurationSeconds = this.anim.getDuration(false);
          const speed = nativeDurationSeconds / targetSeconds;
          this.anim.setSpeed(speed);
        }
      } else {
        this.anim.setSpeed(1);
      }
    }

    _setupTrigger(mode) {
      if (mode === "viewport") {
        const threshold = parseFloat(this.getAttribute("threshold") || "0.3");
        this._observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this._hasPlayedOnce) {
              this._hasPlayedOnce = true;
              this.play();
            }
          });
        }, { threshold });
        this._observer.observe(this);
      } else if (mode === "hover") {
        this.addEventListener("mouseenter", () => this.play());
        this.addEventListener("mouseleave", () => this.stop());
      } else if (mode === "click") {
        this.addEventListener("click", () => {
          if (this.anim.isPaused) this.play();
          else this.pause();
        });
      }
    }

    // Public API -----------------------------------------------------
    play() {
      if (!this.anim && this._deferredBuild) { this._deferredBuild(); return; }
      if (this.anim) this.anim.play();
    }
    pause() { if (this.anim) this.anim.pause(); }
    stop() { if (this.anim) this.anim.stop(); }
    setSpeed(n) { if (this.anim) this.anim.setSpeed(n); }
    setDirection(dir) { if (this.anim) this.anim.setDirection(dir); }
  }

  if (!customElements.get("lottie-element")) {
    customElements.define("lottie-element", LottieElement);
  }
})();
