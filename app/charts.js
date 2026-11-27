// Hand-rolled SVG charts — no libraries, everything drawn from data.js values.

export const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
export const fmt1 = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const fmtSigned = (n, digits = 1) => `${n > 0 ? '+' : ''}${n.toFixed(digits)}`;

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step0 = span / count;
  const mag = 10 ** Math.floor(Math.log10(step0));
  const norm = step0 / mag;
  const step = (norm >= 5 ? 5 : norm >= 2 ? 2 : 1) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step * 0.001; v += step) ticks.push(+v.toFixed(6));
  return { lo, hi, ticks };
}

// Line/area chart with labelled endpoints. values align with labels.
export function lineChart({ labels, values, color = '#c8102e', fmt = fmtInt, height = 250, unit = '' }) {
  const w = 720, h = height, padL = 58, padR = 16, padT = 18, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  let min = Math.min(...values), max = Math.max(...values);
  if (min > 0) min = min - (max - min) * 0.25; // do not start at zero for level series
  const { lo, hi, ticks } = niceTicks(min, max);
  const x = (i) => padL + (i / (values.length - 1)) * iw;
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * ih;
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const grid = ticks.map((t) => `
    <line class="grid-line" x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}"/>
    <text class="axis-label" x="${padL - 7}" y="${y(t) + 4}" text-anchor="end">${fmt(t)}</text>`).join('');
  const xlabels = labels.map((l, i) => (i % 2 === 0 || i === labels.length - 1)
    ? `<text class="axis-label" x="${x(i)}" y="${h - 8}" text-anchor="middle">${l}</text>` : '').join('');
  const first = values[0], last = values[values.length - 1];
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart, ${labels[0]} to ${labels[labels.length - 1]}, ending at ${fmt(last)}${unit}">
  ${grid}
  <polygon points="${padL},${y(lo)} ${pts} ${x(values.length - 1)},${y(lo)}" fill="${color}" opacity="0.08"/>
  <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="${x(0)}" cy="${y(first)}" r="3.6" fill="${color}"/>
  <circle cx="${x(values.length - 1)}" cy="${y(last)}" r="4.2" fill="${color}"/>
  <text class="point-value" x="${x(0)}" y="${y(first) - 10}">${fmt(first)}${unit}</text>
  <text class="point-value" x="${x(values.length - 1)}" y="${y(last) - 10}" text-anchor="end">${fmt(last)}${unit}</text>
  ${xlabels}
</svg>`;
}

// Vertical bar chart with a value label on every bar.
export function barChart({ labels, values, color = '#1d4e89', fmt = fmtInt, height = 250, unit = '' }) {
  const w = 720, h = height, padR = 10, padT = 24, padB = 30;
  const max = Math.max(...values);
  const { hi, ticks } = niceTicks(0, max);
  // left padding sized to the widest tick label so long numbers never clip
  const padL = Math.max(46, Math.ceil(Math.max(...ticks.map((t) => fmt(t).length)) * 7.4) + 14);
  const iw = w - padL - padR, ih = h - padT - padB;
  const bw = iw / values.length;
  const y = (v) => padT + (1 - v / hi) * ih;
  const grid = ticks.map((t) => `
    <line class="grid-line" x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}"/>
    <text class="axis-label" x="${padL - 7}" y="${y(t) + 4}" text-anchor="end">${fmt(t)}</text>`).join('');
  const bars = values.map((v, i) => {
    const bx = padL + i * bw + bw * 0.16, bwid = bw * 0.68;
    return `<rect x="${bx.toFixed(1)}" y="${y(v).toFixed(1)}" width="${bwid.toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}" rx="3" fill="${color}"/>
  <text class="bar-value" x="${(bx + bwid / 2).toFixed(1)}" y="${(y(v) - 6).toFixed(1)}" text-anchor="middle">${fmt(v)}${unit}</text>
  <text class="axis-label" x="${(padL + i * bw + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle">${labels[i]}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart">${grid}${bars}</svg>`;
}

// Donut from parts [{label, value, color}]; centre shows the total label.
export function donut({ parts, centerTop, centerBottom, size = 230 }) {
  const total = parts.reduce((a, p) => a + p.value, 0);
  const r = 84, cx = size / 2, cy = size / 2, stroke = 34;
  let acc = 0;
  const arcs = parts.map((p) => {
    const frac = p.value / total;
    const a0 = -Math.PI / 2 + acc * Math.PI * 2;
    const a1 = a0 + frac * Math.PI * 2;
    acc += frac;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${p.color}" stroke-width="${stroke}"/>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" style="max-width:${size}px;margin:0 auto">
  ${arcs}
  <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="800" fill="#17202b">${centerTop}</text>
  <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11.5" fill="#75839a">${centerBottom}</text>
</svg>`;
}

// Diverging horizontal bars around a zero line (for % changes that go negative).
export function divergingBars({ rows, fmt = (v) => `${fmtSigned(v)}%` }) {
  const w = 720, rowH = 31, padL = 205, padR = 58, h = rows.length * rowH + 8;
  const maxAbs = Math.max(...rows.map((r) => Math.abs(r.pct)), 1);
  const zeroX = padL + ((w - padL - padR) / 2);
  const half = (w - padL - padR) / 2;
  const body = rows.map((r, i) => {
    const y = i * rowH + 6;
    const bw = (Math.abs(r.pct) / maxAbs) * half;
    const bx = r.pct >= 0 ? zeroX : zeroX - bw;
    const fill = r.pct >= 0 ? '#1d4e89' : '#c8102e';
    const tx = r.pct >= 0 ? zeroX + bw + 7 : zeroX - bw - 7;
    const anchor = r.pct >= 0 ? 'start' : 'end';
    return `<text x="${padL - 10}" y="${y + 16}" text-anchor="end" font-size="13.5" fill="#17202b">${r.name}</text>
  <rect x="${bx.toFixed(1)}" y="${y + 3}" width="${bw.toFixed(1)}" height="17" rx="3" fill="${fill}"/>
  <text x="${tx.toFixed(1)}" y="${y + 17}" text-anchor="${anchor}" font-size="13" font-weight="700" fill="#17202b">${fmt(r.pct)}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Diverging bar chart">
  <line x1="${zeroX}" y1="0" x2="${zeroX}" y2="${h}" stroke="#43536a" stroke-width="1.4"/>
  ${body}
</svg>`;
}
