<!-- Paste this whole block into one Webflow Embed (Page Settings > before </body>, or a single Embed component). -->
<style>
[data-slider="list"] {
  will-change: transform;
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
}
[data-slider-nav-group]:not(:has(button:not(:disabled))) {
  display: none;
}
[data-slider-nav="prev"] button,
[data-slider-nav="next"] button,
[data-slider-bullet] {
  cursor: pointer;
}
[data-slider-nav="prev"] button:disabled,
[data-slider-nav="next"] button:disabled {
  cursor: default;
}
[data-slider="viewport"] { position: relative; z-index: 0; }
[data-slider="list"]     { position: relative; z-index: 0; }
[data-slider-nav="prev"],
[data-slider-nav="next"],
[data-slider-bullets] {
  position: absolute;
  z-index: 1001;
}
</style>
<script>
(function () {
  "use strict";
  try {
    var host = "https://cdn.prod.website-files.com";
    if (!document.querySelector('link[rel="preconnect"][href="' + host + '"]')) {
      var pc = document.createElement("link");
      pc.rel = "preconnect";
      pc.href = host;
      pc.crossOrigin = "anonymous";
      document.head.appendChild(pc);
      var dp = document.createElement("link");
      dp.rel = "dns-prefetch";
      dp.href = host;
      document.head.appendChild(dp);
    }
  } catch (e) {}
  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }
  function parseBool(val, fallback) {
    if (val === undefined || val === null || val === "") return fallback;
    return val === "true" || val === "1";
  }
  function parseNum(val, fallback) {
    var n = parseFloat(val);
    return isNaN(n) ? fallback : n;
  }
  function readConfig(wrap) {
    var d = wrap.dataset;
    var masterDraggable = parseBool(d.sliderDraggable, true);
    return {
      autoplay: parseBool(d.sliderAutoplay, true),
      speed: parseNum(d.sliderSpeed, 100),
      direction: d.sliderDirection === "right" ? "right" : "left",
      loop: parseBool(d.sliderLoop, true),
      center: parseBool(d.sliderCenter, false),
      draggableDesktop: parseBool(d.sliderDraggableDesktop, masterDraggable),
      draggableMobile: parseBool(d.sliderDraggableMobile, masterDraggable),
      breakpoint: parseNum(d.sliderBreakpoint, 991),
      pauseHover: parseBool(d.sliderPauseHover, true),
      resumeDelay: parseNum(d.sliderResumeDelay, 0.6),
      snapDuration: parseNum(d.sliderSnapDuration, 0.5),
      snapEase: d.sliderSnapEase || "power3.out",
      dragSnap: parseBool(d.sliderDragSnap, false),
      activeClass: d.sliderActiveClass || "is-active",
      keyboard: parseBool(d.sliderKeyboard, false)
    };
  }
  function flattenDisplayContents(container) {
    Array.prototype.slice.call(container.children).forEach(function (child) {
      if (child.classList.contains("u-display-contents")) {
        Array.prototype.slice.call(child.children).forEach(function (gc) {
          container.appendChild(gc);
        });
        child.remove();
      }
    });
  }
  function unwrapCmsList(container) {
    var dynList = Array.prototype.slice.call(container.children).find(function (c) {
      return c.classList.contains("w-dyn-list");
    });
    if (!dynList) return;
    var itemsWrap = dynList.querySelector(".w-dyn-items");
    var items = itemsWrap ? itemsWrap.children : null;
    if (items) {
      Array.prototype.slice.call(items).forEach(function (item) {
        var content = Array.prototype.slice.call(item.children).find(function (c) {
          return !c.classList.contains("w-condition-invisible");
        });
        if (content) container.appendChild(content);
      });
    }
    dynList.remove();
  }
  var sliderObserver = null;
  var sliderObserverCallbacks = (typeof WeakMap !== "undefined") ? new WeakMap() : null;
  function getSliderObserver() {
    if (sliderObserver || typeof IntersectionObserver === "undefined" || !sliderObserverCallbacks) {
      return sliderObserver;
    }
    sliderObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var cb = sliderObserverCallbacks.get(entry.target);
        if (cb) cb(entry.isIntersecting);
      });
    }, { rootMargin: "800px 0px", threshold: 0 });
    return sliderObserver;
  }
  function setupSlider(wrap) {
    if (wrap.dataset.sliderInit) return;
    wrap.dataset.sliderInit = "true";
    if (typeof gsap === "undefined") {
      console.warn("[slider] GSAP not found — skipping", wrap);
      return;
    }
    var cfg = readConfig(wrap);
    var viewport = wrap.querySelector('[data-slider="viewport"]');
    // FIX: prefer the list INSIDE the viewport. This Webflow build has
    // multiple elements carrying data-slider="list" (a hidden zero-width
    // desktop CMS list + the real mobile track). querySelector on the wrap
    // returned the hidden one first, so Draggable was bound to an empty,
    // zero-width element and nothing moved. Scoping to the viewport picks
    // the real, visible, overflowing track.
    var list = (viewport && viewport.querySelector('[data-slider="list"]')) || wrap.querySelector('[data-slider="list"]');
    if (!viewport || !list) {
      console.warn("[slider] missing viewport or list", wrap);
      return;
    }
    flattenDisplayContents(list);
    unwrapCmsList(list);
    flattenDisplayContents(list);
    var slides = Array.prototype.slice.call(list.children);
    if (!slides.length) return;
    var originalCount = slides.length;
    var allSlides = slides;
    if (cfg.loop) {
      var clone1 = slides.map(function (s) { return s.cloneNode(true); });
      var clone2 = slides.map(function (s) { return s.cloneNode(true); });
      clone1.concat(clone2).forEach(function (s) {
        s.setAttribute("aria-hidden", "true");
        s.setAttribute("tabindex", "-1");
        list.appendChild(s);
      });
      allSlides = Array.prototype.slice.call(list.children);
    }
    var offsets = [];
    var setWidth = 0;
    var viewportWidth = 0;
    function measure() {
      viewportWidth = viewport.clientWidth;
      if (cfg.loop) {
        offsets = slides.map(function (_, i) {
          return allSlides[originalCount + i].offsetLeft;
        });
        setWidth = allSlides[2 * originalCount].offsetLeft - allSlides[originalCount].offsetLeft;
      } else {
        offsets = allSlides.map(function (s) { return s.offsetLeft; });
        setWidth = 0;
      }
    }
    measure();
    function getMaxScroll() {
      var last = allSlides[allSlides.length - 1];
      var total = last.offsetLeft + last.offsetWidth;
      return Math.max(0, total - viewportWidth);
    }
    function targetX(i) {
      var o = offsets[i];
      var x = -o;
      if (cfg.center) {
        var w = (cfg.loop ? allSlides[originalCount + i] : allSlides[i]).offsetWidth;
        x += (viewportWidth - w) / 2;
      }
      return x;
    }
    function nearestEquivalent(target, current, period) {
      if (!period) return target;
      return target + Math.round((current - target) / period) * period;
    }
    function wrapBounds() {
      var maxX = -allSlides[originalCount].offsetLeft;
      var minX = -allSlides[2 * originalCount].offsetLeft;
      return { minX: minX, maxX: maxX };
    }
    function getX() { return gsap.getProperty(list, "x"); }
    function setX(v) { gsap.set(list, { x: v }); }
    function wrapIfNeeded() {
      if (!cfg.loop) return;
      var b = wrapBounds();
      var x = getX();
      var wrapped = gsap.utils.wrap(b.minX, b.maxX, x);
      if (wrapped !== x) {
        setX(wrapped);
        if (draggable) {
          draggable.x = wrapped;
          draggable.update();
        }
      }
    }
    function closestIndex() {
      var x = getX();
      var best = 0, bestDist = Infinity;
      for (var i = 0; i < originalCount; i++) {
        var t = cfg.loop ? nearestEquivalent(targetX(i), x, setWidth) : targetX(i);
        var dist = Math.abs(t - x);
        if (dist < bestDist) { bestDist = dist; best = i; }
      }
      return best;
    }
    var activeIndex = 0;
    var dragging = false;
    var playing = cfg.autoplay;
    var dir = cfg.direction === "right" ? 1 : -1;
    var draggable = null;
    var prevEl = wrap.querySelector('[data-slider-nav="prev"]');
    var nextEl = wrap.querySelector('[data-slider-nav="next"]');
    var prevBtn = prevEl && (prevEl.matches("button") ? prevEl : (prevEl.querySelector("button") || prevEl));
    var nextBtn = nextEl && (nextEl.matches("button") ? nextEl : (nextEl.querySelector("button") || nextEl));
    var bulletsWrap = wrap.querySelector("[data-slider-bullets]");
    var bulletEls = [];
    function buildBullets() {
      if (!bulletsWrap) return;
      var template = bulletsWrap.querySelector("[data-slider-bullet-template]");
      if (template) template = template.cloneNode(true);
      bulletsWrap.innerHTML = "";
      for (var i = 0; i < originalCount; i++) {
        var b = template ? template.cloneNode(true) : document.createElement("button");
        b.removeAttribute("data-slider-bullet-template");
        b.setAttribute("data-slider-bullet", "");
        b.setAttribute("aria-label", "Go to slide " + (i + 1));
        (function (idx) {
          b.addEventListener("click", function () {
            userInteracted();
            goTo(idx);
          });
        })(i);
        bulletsWrap.appendChild(b);
      }
      bulletEls = Array.prototype.slice.call(bulletsWrap.children);
    }
    buildBullets();
    function updateUI() {
      bulletEls.forEach(function (b, i) {
        var isActive = i === activeIndex;
        b.classList.toggle(cfg.activeClass, isActive);
        if (isActive) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
      slides.forEach(function (s, i) {
        s.classList.toggle(cfg.activeClass, i === activeIndex);
      });
      if (!cfg.loop) {
        if (prevBtn) prevBtn.disabled = activeIndex <= 0;
        if (nextBtn) nextBtn.disabled = activeIndex >= originalCount - 1;
      } else {
        if (prevBtn) prevBtn.disabled = false;
        if (nextBtn) nextBtn.disabled = false;
      }
    }
    function updateActiveFromX() {
      var i = closestIndex();
      if (i !== activeIndex) {
        activeIndex = i;
        updateUI();
        primeNeighborImages();
      }
    }
    function userInteracted() {
      playing = false;
      if (cfg.autoplay) {
        gsap.delayedCall(cfg.resumeDelay, function () { playing = true; });
      }
    }
    function goTo(i, opts) {
      opts = opts || {};
      var N = originalCount;
      var idx = ((i % N) + N) % N;
      activeIndex = idx;
      primeNeighborImages();
      var target = targetX(idx);
      if (cfg.loop) target = nearestEquivalent(target, getX(), setWidth);
      else target = gsap.utils.clamp(-getMaxScroll(), 0, target);
      gsap.to(list, {
        x: target,
        duration: opts.duration != null ? opts.duration : cfg.snapDuration,
        ease: opts.ease || cfg.snapEase,
        onUpdate: function () {
          wrapIfNeeded();
          if (draggable) draggable.update();
        },
        onComplete: function () {
          wrapIfNeeded();
          if (draggable) draggable.update();
          updateUI();
        }
      });
    }
    var imagesPrimed = false;
    function primeAllImages() {
      if (imagesPrimed) return;
      imagesPrimed = true;
      var imgs = list.querySelectorAll("img");
      for (var i = 0; i < imgs.length; i++) {
        imgs[i].loading = "eager";
        imgs[i].decoding = "async";
      }
      primeNeighborImages();
    }
    function primeNeighborImages() {
      if (!imagesPrimed) return;
      var toBoost = [activeIndex, (activeIndex + 1) % originalCount, (activeIndex - 1 + originalCount) % originalCount];
      toBoost.forEach(function (idx) {
        var el = cfg.loop ? allSlides[originalCount + idx] : allSlides[idx];
        if (!el) return;
        var imgs = el.querySelectorAll("img");
        for (var i = 0; i < imgs.length; i++) {
          imgs[i].setAttribute("fetchpriority", "high");
          try { imgs[i].fetchPriority = "high"; } catch (e) {}
        }
      });
    }
    function safeRemeasure() {
      measure();
      if (dragging) return;
      var target = targetX(activeIndex);
      if (cfg.loop) target = nearestEquivalent(target, getX(), setWidth);
      else target = gsap.utils.clamp(-getMaxScroll(), 0, target);
      setX(target);
      wrapIfNeeded();
      if (draggable) draggable.update();
    }
    function waitForActiveImages() {
      var el = cfg.loop ? allSlides[originalCount + activeIndex] : allSlides[activeIndex];
      if (!el) return;
      var imgs = Array.prototype.slice.call(el.querySelectorAll("img"));
      var pending = imgs.filter(function (img) { return !img.complete; }).length;
      if (!pending) return;
      imgs.forEach(function (img) {
        if (img.complete) return;
        img.addEventListener("load", function onLoad() {
          img.removeEventListener("load", onLoad);
          img.removeEventListener("error", onLoad);
          pending--;
          if (pending <= 0) safeRemeasure();
        });
        img.addEventListener("error", function onLoad() {
          img.removeEventListener("load", onLoad);
          img.removeEventListener("error", onLoad);
          pending--;
          if (pending <= 0) safeRemeasure();
        });
      });
    }
    var inViewport = false;
    var observer = getSliderObserver();
    if (observer && sliderObserverCallbacks) {
      sliderObserverCallbacks.set(wrap, function (isIntersecting) {
        inViewport = isIntersecting;
        if (isIntersecting) {
          primeAllImages();
          waitForActiveImages();
        }
      });
      observer.observe(wrap);
    } else {
      inViewport = true;
      primeAllImages();
    }
    (function initPosition() {
      var target = targetX(0);
      setX(target);
      wrapIfNeeded();
      updateUI();
    })();
    if (prevBtn) prevBtn.addEventListener("click", function () { userInteracted(); goTo(activeIndex - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { userInteracted(); goTo(activeIndex + 1); });
    if (cfg.pauseHover) {
      wrap.addEventListener("mouseenter", function () { playing = false; });
      wrap.addEventListener("mouseleave", function () { if (cfg.autoplay && !dragging) playing = true; });
    }
    if (cfg.keyboard) {
      wrap.setAttribute("tabindex", wrap.getAttribute("tabindex") || "0");
      wrap.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { userInteracted(); goTo(activeIndex + 1); }
        if (e.key === "ArrowLeft") { userInteracted(); goTo(activeIndex - 1); }
      });
    }
    function tick(time, deltaTime) {
      if (!inViewport) return;
      if (!playing || dragging) return;
      var dx = dir * cfg.speed * (deltaTime / 1000);
      setX(getX() + dx);
      if (cfg.loop) {
        wrapIfNeeded();
      } else {
        var max = getMaxScroll();
        var x = getX();
        if (x >= 0) { setX(0); dir = -1; }
        else if (x <= -max) { setX(-max); dir = 1; }
      }
      if (draggable) draggable.update();
      updateActiveFromX();
    }
    gsap.ticker.add(tick);
    function isDesktop() { return window.innerWidth > cfg.breakpoint; }
    function dragAllowed() { return isDesktop() ? cfg.draggableDesktop : cfg.draggableMobile; }
    function afterDragSettle() {
      dragging = false;
      if (cfg.center || cfg.dragSnap) {
        goTo(closestIndex());
      } else if (cfg.autoplay) {
        gsap.delayedCall(cfg.resumeDelay, function () { playing = true; });
      }
    }
    if (typeof Draggable !== "undefined") {
      var instances = Draggable.create(list, {
        type: "x",
        inertia: typeof InertiaPlugin !== "undefined",
        allowNativeTouchScrolling: false,
        cursor: "grab",
        activeCursor: "grabbing",
        bounds: cfg.loop ? null : { minX: -getMaxScroll(), maxX: 0 },
        onPress: function () { dragging = true; playing = false; },
        onDrag: function () { wrapIfNeeded(); updateActiveFromX(); },
        onThrowUpdate: function () { wrapIfNeeded(); updateActiveFromX(); },
        onRelease: function () { if (!this.isThrowing) afterDragSettle(); },
        onThrowComplete: function () { afterDragSettle(); }
      });
      draggable = instances[0];
      draggable.enabled(dragAllowed());
    }
    var resizeT;
    window.addEventListener("resize", function () {
      clearTimeout(resizeT);
      resizeT = setTimeout(function () {
        measure();
        if (draggable) {
          draggable.enabled(dragAllowed());
          if (!cfg.loop) draggable.applyBounds({ minX: -getMaxScroll(), maxX: 0 });
        }
        goTo(activeIndex, { duration: 0 });
      }, 150);
    });
  }
  ready(function () {
    if (typeof gsap !== "undefined") {
      if (typeof Draggable !== "undefined" && typeof InertiaPlugin !== "undefined") {
        gsap.registerPlugin(Draggable, InertiaPlugin);
      } else if (typeof Draggable !== "undefined") {
        gsap.registerPlugin(Draggable);
      }
    }
    var wraps = document.querySelectorAll('[data-slider="wrap"]');
    wraps.forEach(function (wrap) {
      var parentWrap = wrap.parentElement && wrap.parentElement.closest('[data-slider="wrap"]');
      if (parentWrap) return;
      setupSlider(wrap);
    });
  });
})();
</script>
