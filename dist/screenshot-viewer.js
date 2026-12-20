// Loaded once, on the first project gallery. The parent dialog owns the page lock.
(() => {
  const grid = document.querySelector('.people-gallery__grid');
  const dialog = document.createElement('dialog');
  dialog.className = 'screenshot-viewer';
  dialog.setAttribute('aria-label', 'Screenshot viewer');
  dialog.innerHTML = `
    <button class="people-gallery__close" type="button" aria-label="Close screenshot" autofocus>×</button>
    <div class="screenshot-viewer__stage"><img alt="" draggable="false"></div>
    <div class="people-gallery__pages">
      <button type="button" aria-label="Previous screenshot">‹</button>
      <span aria-live="polite"></span>
      <button type="button" aria-label="Next screenshot">›</button>
    </div>`;
  document.body.append(dialog);
  const stage = dialog.querySelector('.screenshot-viewer__stage');
  const image = stage.querySelector('img');
  const [close, prev, next] = dialog.querySelectorAll('button');
  const caption = dialog.querySelector('span');
  const pointers = new Map();
  let tiles, index, origin, request, gesture, tap, backdropTap;
  let scale = 1, x = 0, y = 0;
  const clamp = (n, limit) => Math.max(-limit, Math.min(limit, n));
  function paint() {
    x = clamp(x, Math.max(0, (image.offsetWidth * scale - stage.clientWidth) / 2));
    y = clamp(y, Math.max(0, (image.offsetHeight * scale - stage.clientHeight) / 2));
    image.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
  }
  function fit() {
    if (!image.naturalWidth || !dialog.open) return;
    const ratio = image.naturalWidth / image.naturalHeight;
    image.style.width = Math.min(stage.clientWidth, stage.clientHeight * ratio) + 'px';
    image.style.height = Math.min(stage.clientHeight, stage.clientWidth / ratio) + 'px';
    paint();
  }
  new ResizeObserver(fit).observe(stage);
  image.onload = fit;

  function show(i) {
    index = (i + tiles.length) % tiles.length;
    const thumb = tiles[index].querySelector('img');
    pointers.clear();
    gesture = tap = null;
    scale = 1;
    x = y = 0;
    image.alt = thumb.alt;
    image.src = thumb.currentSrc || thumb.src;
    caption.textContent = `${index + 1} / ${tiles.length} · ${tiles[index].querySelector('figcaption').textContent}`;
    prev.hidden = next.hidden = tiles.length === 1;
    fit();
    request = null;
    if (thumb.getAttribute('src') === thumb.dataset.full) return;
    const full = request = new Image();
    full.src = thumb.dataset.full;
    full.decode().then(() => {
      if (request === full && dialog.open) image.src = full.src;
    }).catch(() => { /* Keep the preview if the original is unavailable. */ });
  }
  grid.openScreenshot = tile => {
    if (dialog.open) return;
    tiles = [...grid.children];
    origin = tile;
    dialog.showModal();
    show(tiles.indexOf(tile));
  };
  close.onclick = () => dialog.close();
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  dialog.onkeydown = e => {
    if (e.key === 'ArrowLeft') prev.click();
    if (e.key === 'ArrowRight') next.click();
  };
  dialog.onclose = () => {
    if (dialog.open) return;
    request = null;
    pointers.clear();
    image.removeAttribute('src');
    origin.focus({ preventScroll: true });
    tiles = origin = null;
  };

  // Coordinates are relative to the stage centre, the image's transform origin.
  const point = e => {
    const rect = stage.getBoundingClientRect();
    return { x: e.clientX - rect.left - rect.width / 2, y: e.clientY - rect.top - rect.height / 2 };
  };
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  function sample() {
    const [a, b = a] = pointers.values();
    return { cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, span: Math.max(1, distance(a, b)) };
  }
  function begin(multi) {
    gesture = { ...sample(), scale, x, y, multi };
  }
  stage.onpointerdown = e => {
    if (e.button !== 0 || pointers.size >= 2) return;
    e.preventDefault();
    backdropTap = false;
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, point(e));
    begin(pointers.size > 1);
    if (gesture.multi) tap = null;
  };
  stage.onpointermove = e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, point(e));
    const { cx, cy, span } = sample();
    scale = Math.min(6, Math.max(1, gesture.scale * span / gesture.span));
    x = cx - (gesture.cx - gesture.x) * scale / gesture.scale;
    y = cy - (gesture.cy - gesture.y) * scale / gesture.scale;
    paint();
  };
  stage.onpointerup = stage.onpointercancel = e => {
    if (!pointers.delete(e.pointerId)) return;
    if (pointers.size) return begin(true);
    if (gesture.multi || e.type === 'pointercancel') return;
    const p = point(e), dx = p.x - gesture.cx, dy = p.y - gesture.cy;
    if (scale === 1 && dy > 70 && dy > Math.abs(dx) * 1.25) return dialog.close();
    if (scale === 1 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) return show(index - Math.sign(dx));
    if (Math.hypot(dx, dy) > 10) return;
    backdropTap = Math.abs(p.x - x) > image.offsetWidth * scale / 2 || Math.abs(p.y - y) > image.offsetHeight * scale / 2;
    if (backdropTap) return;
    if (tap && e.timeStamp - tap.time < 310 && distance(tap, p) < 32) {
      scale = scale > 1 ? 1 : 3;
      x = p.x * (1 - scale);
      y = p.y * (1 - scale);
      tap = null;
      paint();
    } else tap = { ...p, time: e.timeStamp };
  };
  // Consume the tap here so its click cannot reach a tile under the closing viewer.
  stage.onclick = () => { if (backdropTap) dialog.close(); };
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
})();
