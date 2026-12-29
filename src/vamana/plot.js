const display = new Intl.NumberFormat(undefined, { maximumSignificantDigits: 4 });

export function drawPlot(plot, points, query, neighbors, exact) {
  const width = plot.clientWidth;
  const height = plot.clientHeight;
  if (!width || !height) return [];
  const context = plot.getContext('2d');
  const style = getComputedStyle(plot);
  const palette = name => style.getPropertyValue('--plot-' + name).trim();
  const ratio = window.devicePixelRatio || 1;
  plot.width = Math.round(width * ratio);
  plot.height = Math.round(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const box = { left: 52, top: 20, right: width - 18, bottom: height - 34 };
  const xs = points.map(point => point.x);
  const ys = points.map(point => point.y);
  const spread = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) || 1;
  const scale = 0.85 * Math.min(box.right - box.left, box.bottom - box.top) / spread;
  const centerX = (Math.max(...xs) + Math.min(...xs)) / 2;
  const centerY = (Math.max(...ys) + Math.min(...ys)) / 2;
  const originX = (box.left + box.right) / 2;
  const originY = (box.top + box.bottom) / 2;
  const positions = points.map(point => ({
    x: originX + (point.x - centerX) * scale,
    y: originY - (point.y - centerY) * scale,
  }));

  function line(x1, y1, x2, y2) {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
  }

  context.font = '11px system-ui, sans-serif';
  context.strokeStyle = palette('grid') || '#e2e9e3';
  context.fillStyle = palette('label') || '#50635c';
  for (let tick = 0; tick <= 4; tick++) {
    const x = box.left + (box.right - box.left) * tick / 4;
    const y = box.top + (box.bottom - box.top) * tick / 4;
    line(x, box.top, x, box.bottom);
    line(box.left, y, box.right, y);
    context.textAlign = 'center';
    context.fillText(display.format(centerX + (x - originX) / scale), x, box.bottom + 18, 60);
    context.textAlign = 'right';
    context.fillText(display.format(centerY - (y - originY) / scale), box.left - 7, y + 4, 45);
  }

  const targetIds = new Set(neighbors.map(([index]) => index));
  const origin = positions[query];
  const green = palette('vamana') || '#116656';
  context.strokeStyle = green;
  context.lineWidth = 2;
  for (const index of targetIds) {
    const target = positions[index];
    line(origin.x, origin.y, target.x, target.y);
  }

  const background = palette('background') || '#fff';
  const queryColor = palette('query') || '#b6581a';
  const drawPoint = ({ x, y }, index) => {
    const selected = index === query;
    const near = targetIds.has(index);
    context.beginPath();
    context.arc(x, y, selected ? 8 : near ? 6 : 4.5, 0, 2 * Math.PI);
    context.fillStyle = selected ? queryColor : near ? green : '#82958d';
    context.fill();
    context.strokeStyle = background;
    context.stroke();
  };
  positions.forEach((point, index) => {
    if (index !== query) drawPoint(point, index);
  });
  drawPoint(origin, query);

  context.strokeStyle = palette('exact') || '#733bb0';
  context.lineWidth = 2.5;
  for (const index of exact) {
    const { x, y } = positions[index];
    context.beginPath();
    context.arc(x, y, 10, 0, 2 * Math.PI);
    context.stroke();
  }
  return positions;
}

export function pickPoint(positions, plot, clientX, clientY) {
  const box = plot.getBoundingClientRect();
  let nearest = 14;
  let chosen = -1;
  positions.forEach(({ x, y }, index) => {
    const distance = Math.hypot(clientX - box.left - x, clientY - box.top - y);
    if (distance < nearest) {
      nearest = distance;
      chosen = index;
    }
  });
  return chosen;
}
