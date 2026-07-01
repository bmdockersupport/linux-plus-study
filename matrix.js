/* Faint Matrix-style digital rain background. Intentionally subtle: low opacity,
   slow cadence, sits behind all content. Respects prefers-reduced-motion. */
(function () {
  const canvas = document.getElementById("matrix");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // Linux-flavored glyphs: katakana (the classic look) + shell punctuation + hex
  const GLYPHS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈ01<>/$~#|&_={}[]+*".split("");
  const FONT = 16;
  let cols, drops, W, H;

  function resize() {
    W = canvas.width = window.innerWidth || 1024;
    H = canvas.height = window.innerHeight || 768;
    cols = Math.max(1, Math.floor(W / FONT));
    drops = new Array(cols).fill(0).map(() => Math.floor((Math.random() * H) / FONT));
    ctx.font = FONT + "px monospace";
  }

  function draw() {
    // translucent fade so trails dim out gradually
    ctx.fillStyle = "rgba(13, 17, 23, 0.08)";
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < cols; i++) {
      const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      const x = i * FONT;
      const y = drops[i] * FONT;
      // occasional brighter "lead" glyph, mostly dim green
      ctx.fillStyle = Math.random() > 0.975 ? "rgba(150, 255, 170, 0.55)" : "rgba(63, 185, 80, 0.35)";
      ctx.fillText(ch, x, y);
      if (y > H && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  resize();
  window.addEventListener("resize", resize);

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    // one static, very faint frame — no animation
    ctx.fillStyle = "rgba(63,185,80,0.18)";
    for (let i = 0; i < cols; i++) {
      ctx.fillText(GLYPHS[i % GLYPHS.length], i * FONT, ((i * 37) % Math.floor(H / FONT)) * FONT);
    }
    return;
  }

  // ~14 fps — slow and calm, easy on the CPU
  let last = 0;
  function loop(t) {
    if (t - last > 70) { draw(); last = t; }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
