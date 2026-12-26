// steady(renderer): one line after making a three.js renderer, and a page that struggles stutters without flashing black.
// Setting a canvas's size wipes it, even to the size it already had. A resize that comes after the drawing, or in a frame that draws nothing, goes to the screen empty.
// So a new size waits here until the page is about to draw, and the last picture stays up until then.
export function steady(r) {
  if (r.steady) return r; r.steady = true; let want = null; const size = r.setSize, ratio = r.setPixelRatio, was = r.getSize, now = { width: 0, height: 0, set(w, h) { this.width = w; this.height = h; return this; } };
  const flush = () => { if (!want || r.getRenderTarget()) return; const [w, h, style] = want, c = r.domElement, k = r.getPixelRatio(); want = null; was.call(r, now); if (style === false && now.width === w && now.height === h && c.width === Math.floor(w * k) && c.height === Math.floor(h * k)) return; size.call(r, w, h, style); };
  r.setSize = (w, h, style) => { want = [w, h, style]; }; r.setPixelRatio = v => { const had = want; ratio.call(r, v); want = had || want; };
  for (const n of ['render', 'clear', 'getSize', 'getDrawingBufferSize', 'getViewport']) { const f = r[n]; r[n] = (...a) => { flush(); return f.apply(r, a); }; } return r;
}
