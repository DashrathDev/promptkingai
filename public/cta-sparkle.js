/* Prompt King · copy-button sparkle.
   Adds a ripple and a burst of gold/purple sparkles when a Copy button
   is clicked. The copy itself and the "Copied" state stay in CopyPrompt.js.
   Styles live in app/cta-animations.css. */
(function () {
  if (window.__pkSparkle) return;
  window.__pkSparkle = true;
  var SEL = ".copy-main-btn, .prompt-quick-copy";
  var COLORS = ["#f5c76b", "#e2a032", "#8656cf", "#6f3bb8"];

  document.addEventListener(
    "click",
    function (e) {
      var b = e.target.closest && e.target.closest(SEL);
      if (!b) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var r = b.getBoundingClientRect();
      var x = e.clientX || r.left + r.width / 2;
      var y = e.clientY || r.top + r.height / 2;

      var s = Math.max(r.width, r.height) * 2.2;
      var rp = document.createElement("span");
      rp.className = "pk-ripple";
      rp.style.cssText =
        "width:" + s + "px;height:" + s + "px;left:" + (x - r.left - s / 2) + "px;top:" + (y - r.top - s / 2) + "px";
      b.appendChild(rp);
      setTimeout(function () { rp.remove(); }, 650);

      for (var i = 0; i < 14; i++) {
        var p = document.createElement("i");
        p.className = "pk-spark";
        p.setAttribute("aria-hidden", "true");
        p.style.left = x + "px";
        p.style.top = y + "px";
        p.style.background = COLORS[i % COLORS.length];
        document.body.appendChild(p);
        var a = Math.random() * Math.PI * 2;
        var d = 36 + Math.random() * 54;
        var anim = p.animate(
          [
            { transform: "translate(-50%,-50%) scale(0) rotate(0deg)", opacity: 1 },
            {
              transform:
                "translate(calc(-50% + " + (Math.cos(a) * d).toFixed(1) + "px), calc(-50% + " +
                (Math.sin(a) * d).toFixed(1) + "px)) scale(" + (0.7 + Math.random() * 0.8).toFixed(2) + ") rotate(170deg)",
              opacity: 0,
            },
          ],
          { duration: 650 + Math.random() * 350, easing: "cubic-bezier(.2,.8,.2,1)" }
        );
        anim.onfinish = (function (el) { return function () { el.remove(); }; })(p);
      }
    },
    { passive: true }
  );
})();
