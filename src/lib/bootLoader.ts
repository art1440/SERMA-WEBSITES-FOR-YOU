/**
 * First-visit loading screen. The markup is server HTML (see BootLoader) so it
 * covers the blank paint before the gallery's client JS hydrates. This script
 * is inlined next to that markup: it advances the percentage, then finishes
 * the bar and fades the overlay once the page is ready.
 *
 * Ready means the heavy home page has mounted (`serma-boot-ready` from
 * BootLoaderReady) or, on every other route, the document has parsed. A timeout
 * always dismisses it. The flag lives in sessionStorage only, same as the
 * colour scheme, so a later load in the same tab does not play it again.
 * Nothing here may throw into the page.
 */
export const BOOT_KEY = "serma-boot";
export const BOOT_READY_EVENT = "serma-boot-ready";

/**
 * Before first paint: hide the overlay if this tab already showed it.
 * `__sermaBootSkip` survives hydration rewriting `<html class>`, so the guard
 * can put the class back before the next paint.
 */
export const BOOT_SKIP_SCRIPT = `(function(){try{if(sessionStorage.getItem("${BOOT_KEY}")==="1"){document.documentElement.classList.add("boot-skip");window.__sermaBootSkip=1}}catch(e){}})();`;

export const BOOT_SCRIPT = `(function(){
  var root = document.documentElement;
  if (root.classList.contains("boot-skip")) return;
  try { sessionStorage.setItem("${BOOT_KEY}", "1"); } catch (e) {}
  var reduce = false;
  try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var started = performance.now();
  var phone = false;
  try { phone = matchMedia("(max-width: 760px)").matches; } catch (e) {}
  var MIN = reduce || phone ? 0 : 700;
  var FADE = reduce || phone ? 120 : 320;
  var settled = false;
  var ticking = true;

  function q() {
    return {
      fill: document.querySelector("#boot-loader .boot-fill"),
      track: document.querySelector("#boot-loader .boot-track"),
      pct: document.querySelector("#boot-loader .boot-pct"),
      loader: document.getElementById("boot-loader")
    };
  }
  function measure() {
    var n = q();
    if (!n.fill || !n.track) return 0;
    var tw = n.track.getBoundingClientRect().width;
    if (tw <= 0) return 0;
    return Math.max(0, Math.min(100, Math.round(n.fill.getBoundingClientRect().width / tw * 100)));
  }
  function show(v) {
    var n = q();
    if (!n.pct || !n.track) return;
    var s = v + "%";
    if (n.pct.textContent !== s) n.pct.textContent = s;
    if (n.track.getAttribute("aria-valuenow") !== String(v)) n.track.setAttribute("aria-valuenow", String(v));
  }
  var last = -1;
  function loop() {
    if (!ticking) return;
    var v = measure();
    if (v !== last) { last = v; show(v); }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  function hide() {
    ticking = false;
    show(100);
    root.classList.add("boot-done");
    var n = q();
    if (n.loader) n.loader.setAttribute("aria-hidden", "true");
    setTimeout(function () { root.classList.add("boot-off"); }, FADE);
  }
  function finish() {
    if (settled) return;
    settled = true;
    ticking = false;
    var n = q();
    if (!n.fill || reduce) {
      if (n.fill) { n.fill.style.animation = "none"; n.fill.style.width = "100%"; }
      hide();
      return;
    }
    var current = measure();
    n.fill.style.animation = "none";
    n.fill.style.width = current + "%";
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        n.fill.style.transition = "width 360ms cubic-bezier(0.22, 1, 0.36, 1)";
        n.fill.style.width = "100%";
        var t0 = performance.now();
        function step() {
          var t = Math.min(1, (performance.now() - t0) / 360);
          show(Math.round(current + (100 - current) * (1 - Math.pow(1 - t, 2))));
          if (t < 1) requestAnimationFrame(step);
          else hide();
        }
        requestAnimationFrame(step);
      });
    });
  }
  function arm() {
    setTimeout(finish, Math.max(0, MIN - (performance.now() - started)));
  }
  function onDom() {
    if (document.querySelector(".gx, [data-legacy-home]")) return;
    arm();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onDom);
  else onDom();
  window.addEventListener("${BOOT_READY_EVENT}", arm);
  setTimeout(arm, 7000);
})();`;
