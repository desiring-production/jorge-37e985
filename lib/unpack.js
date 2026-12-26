// unpack.js: gives back a file packed by build/split/packed.py, byte for byte. unpack(response) -> ArrayBuffer
export async function unpack(r) {
  const z = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), l = new DataView(z.buffer).getUint32(0, true), { size, s } = JSON.parse(new TextDecoder().decode(z.subarray(4, 4 + l))), out = new ArrayBuffer(size), B = new Uint8Array(out);
  let p = 4 + l, o = 0;   // where to read, where to write
  for (const [b, n, w] of s) {
    const N = n * w;
    if (!b) B.set(z.subarray(p, p + n), o);
    else if (b === 1) for (let c = 0, q = p; c < w; c++) for (let i = 0, v = 0, k = o + c; i < n; i++, k += w) B[k] = v += z[q++];
    else if (b === 2) { const a = new Uint16Array(out, o, N); for (let c = 0, q = p; c < w; c++) for (let i = 0, v = 0, k = c; i < n; i++, k += w, q++) { const d = z[q] << 8 | z[q + N]; a[k] = v += d & 1 ? -(d + 1 >> 1) : d >> 1; } }
    else { const a = new Uint32Array(out, o, N); for (let c = 0, q = p; c < w; c++) for (let i = 0, v = 0, k = c; i < n; i++, k += w, q++) { const d = (z[q] << 24 | z[q + N] << 16 | z[q + 2 * N] << 8 | z[q + 3 * N]) >>> 0; a[k] = v = (v + (d & 1 ? -Math.floor((d + 1) / 2) : d >>> 1)) >>> 0; } }
    p += N * (b || 1); o += N * (b || 1);
  }
  return out;
}
