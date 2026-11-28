// Angka Nusantara — charts.js
// Hand-rolled inline-SVG charts. No libraries: each helper takes plain data
// and returns an SVG string the views drop into the page. All charts carry a
// <title> so they stay meaningful to screen readers.

const NS = 'http://www.w3.org/2000/svg';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Vertical bar chart. Values may be negative (drawn below the zero line).
export function barChart({ data, unit = '', height = 220, color = 'var(--teal)', negColor = 'var(--red)', format = (v) => v }) {
  const w = 640;
  const h = height;
  const padL = 34;
  const padR = 8;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const max = Math.max(...data.map((d) => d.value), 0);
  const min = Math.min(...data.map((d) => d.value), 0);
  const span = max - min || 1;
  const y = (v) => padT + ((max - v) / span) * plotH;
  const zeroY = y(0);
  const step = plotW / data.length;
  const barW = Math.min(54, step * 0.58);
  let bars = '';
  let labels = '';
  data.forEach((d, i) => {
    const cx = padL + step * i + step / 2;
    const top = y(Math.max(d.value, 0));
    const bottom = y(Math.min(d.value, 0));
    const fill = d.value < 0 ? negColor : color;
    bars += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW}" height="${Math.max(bottom - top, 1).toFixed(1)}" rx="3" fill="${fill}"/>`;
    const valY = d.value < 0 ? bottom + 14 : top - 5;
    labels += `<text x="${cx.toFixed(1)}" y="${valY.toFixed(1)}" class="chart-val">${esc(format(d.value))}${unit}</text>`;
    labels += `<text x="${cx.toFixed(1)}" y="${(h - 8).toFixed(1)}" class="chart-lab">${esc(d.label)}</text>`;
  });
  const grid = `<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${w - padR}" y2="${zeroY.toFixed(1)}" class="chart-axis"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Bar chart">${grid}${bars}${labels}</svg>`;
}

// Line chart with dots and end labels. `labelsEvery` thins the x labels.
export function lineChart({ data, unit = '', height = 240, color = 'var(--teal)', format = (v) => v, minPad = 0.92, maxPad = 1.04 }) {
  const w = 640;
  const h = height;
  const padL = 40;
  const padR = 16;
  const padT = 20;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const rawMin = Math.min(...data.map((d) => d.value));
  const rawMax = Math.max(...data.map((d) => d.value));
  const lo = rawMin > 0 ? rawMin * minPad : rawMin * maxPad;
  const hi = rawMax * maxPad;
  const span = hi - lo || 1;
  const x = (i) => padL + (i / (data.length - 1)) * plotW;
  const y = (v) => padT + ((hi - v) / span) * plotH;
  const pts = data.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  let dots = '';
  let labels = '';
  data.forEach((d, i) => {
    const anchor = i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle';
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="4" class="chart-dot" fill="${color}"/>`;
    labels += `<text x="${x(i).toFixed(1)}" y="${(y(d.value) - 10).toFixed(1)}" class="chart-val" style="text-anchor:${anchor}">${esc(format(d.value))}${unit}</text>`;
    labels += `<text x="${x(i).toFixed(1)}" y="${(h - 8).toFixed(1)}" class="chart-lab" style="text-anchor:${anchor}">${esc(d.label)}</text>`;
  });
  const area = `${padL},${(padT + plotH).toFixed(1)} ${pts} ${(padL + plotW).toFixed(1)},${(padT + plotH).toFixed(1)}`;
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Line chart"><polygon points="${area}" class="chart-area"/><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}

// Horizontal bars for ranked lists (provinces).
export function hbarChart({ data, unit = '', color = 'var(--teal)', format = (v) => v }) {
  const rowH = 34;
  const w = 640;
  const h = data.length * rowH + 8;
  const padL = 118;
  const padR = 64;
  const plotW = w - padL - padR;
  const max = Math.max(...data.map((d) => d.value));
  let rows = '';
  data.forEach((d, i) => {
    const yTop = 4 + i * rowH;
    const bw = Math.max((d.value / max) * plotW, 2);
    rows += `<text x="${padL - 10}" y="${yTop + 17}" class="chart-lab chart-lab-r">${esc(d.label)}</text>`;
    rows += `<rect x="${padL}" y="${yTop + 4}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${color}"/>`;
    rows += `<text x="${(padL + bw + 8).toFixed(1)}" y="${yTop + 18}" class="chart-val chart-val-l">${esc(format(d.value))}${unit}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Horizontal bar chart">${rows}</svg>`;
}

// The signature piece: a 10×10 waffle where each dot is 1% of Indonesia's
// population, coloured by segment. Segments must sum to 100 dots.
export function waffle({ segments }) {
  let cells = '';
  let idx = 0;
  for (const seg of segments) {
    for (let k = 0; k < seg.dots; k++) {
      const col = idx % 10;
      const row = Math.floor(idx / 10);
      cells += `<circle cx="${14 + col * 27}" cy="${14 + row * 27}" r="10" class="waffle-dot ${seg.cls}"><title>${esc(seg.group)}</title></circle>`;
      idx++;
    }
  }
  const legend = segments
    .map((s) => `<span class="legend-item"><span class="legend-swatch ${s.cls}"></span>${esc(s.group)} — <strong>${s.pct}%</strong></span>`)
    .join('');
  return `<div class="waffle-wrap"><svg viewBox="0 0 271 271" class="waffle" role="img" aria-label="Waffle chart: Indonesia as 100 people, by age group">${cells}</svg><div class="legend">${legend}</div></div>`;
}
