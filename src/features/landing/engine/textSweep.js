/*
 * Grey -> white sweep for an HTML heading: `top` is a white copy laid exactly over the grey text.
 * set(p) shows the white copy line by line, left to right, for p from 0 to 1 (same as the
 * original artwork reveal: each line fills completely before the next one starts).
 */
const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function textSweep(top, scope) {
  if (!top) return () => {};
  let lines = null;
  let last = -1;
  // line boxes change with the window size: measure again after a resize
  const reset = () => { lines = null; last = -1; };
  scope.listen('resize', reset);
  document.fonts?.ready.then(reset);
  const measure = () => {
    const b = top.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(top);
    const rows = [];
    [...range.getClientRects()].forEach((r) => {
      if (!r.width || !r.height) return;
      const y0 = r.top - b.top, y1 = r.bottom - b.top, x0 = r.left - b.left, x1 = r.right - b.left;
      const row = rows.find((q) => Math.abs((q.y0 + q.y1) / 2 - (y0 + y1) / 2) < (y1 - y0) / 2);
      if (row) { row.x0 = Math.min(row.x0, x0); row.x1 = Math.max(row.x1, x1); row.y0 = Math.min(row.y0, y0); row.y1 = Math.max(row.y1, y1); }
      else rows.push({ x0, x1, y0, y1 });
    });
    rows.sort((a, c) => a.y0 - c.y0);
    // bands meet halfway between lines, so nothing is cut off between them
    rows.forEach((r, i) => {
      r.top = i ? (rows[i - 1].y1 + r.y0) / 2 : r.y0 - 12;
      r.bot = i < rows.length - 1 ? (r.y1 + rows[i + 1].y0) / 2 : r.y1 + 12;
      r.w = r.x1 - r.x0 + 4;
    });
    lines = rows;
  };
  return (p) => {
    p = clamp(p);
    if (lines && Math.abs(p - last) < 0.0008) return;
    if (!lines) measure();
    last = p;
    const total = lines.reduce((s, r) => s + r.w, 0);
    let left = p * total;
    const pts = [];
    const L = Math.min(...lines.map((r) => r.x0)) - 8;
    lines.forEach((r) => {
      const show = Math.max(0, Math.min(left, r.w));
      left -= r.w;
      if (show <= 0) return;
      const x = (r.x0 - 2 + show).toFixed(1);
      pts.push(`${x}px ${r.top.toFixed(1)}px`, `${x}px ${r.bot.toFixed(1)}px`);
    });
    if (!pts.length) { top.style.clipPath = 'inset(0 100% 0 0)'; return; }
    const bot = pts[pts.length - 1].split(' ')[1];
    top.style.clipPath = `polygon(${L}px ${lines[0].top.toFixed(1)}px, ${pts.join(', ')}, ${L}px ${bot})`;
  };
}
