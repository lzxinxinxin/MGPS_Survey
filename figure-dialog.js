(() => {
  const links = [...document.querySelectorAll('a.figure-link')];
  if (!links.length || typeof HTMLDialogElement === 'undefined' ||
      typeof HTMLDialogElement.prototype.showModal !== 'function') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'figure-dialog';
  dialog.id = 'figure-viewer';
  dialog.setAttribute('aria-labelledby', 'figure-viewer-title');
  dialog.innerHTML = `
    <header class="figure-dialog__toolbar">
      <h2 id="figure-viewer-title" class="figure-dialog__title">Figure</h2>
      <div class="figure-dialog__controls">
        <button type="button" data-action="out" aria-label="Zoom out" title="Zoom out (−)">−</button>
        <button type="button" data-action="fit" aria-label="Fit image to viewer" title="Fit image (0)">Fit</button>
        <button type="button" data-action="in" aria-label="Zoom in" title="Zoom in (+)">+</button>
        <button type="button" data-action="close" aria-label="Close figure" title="Close figure (Esc)" autofocus>×</button>
      </div>
    </header>
    <div class="figure-dialog__viewport" tabindex="0" role="region" aria-label="Figure image. Scroll to pan when zoomed.">
      <div class="figure-dialog__canvas">
        <img class="figure-dialog__image" alt="" draggable="false">
      </div>
    </div>`;
  if (document.documentElement.lang === 'zh-CN') {
    const labels = {out:'缩小', in:'放大', fit:'适应窗口', close:'关闭图片'};
    for(const button of dialog.querySelectorAll('[data-action]')){
      const label=labels[button.dataset.action];
      button.setAttribute('aria-label',label);
      button.title=label;
      if(button.dataset.action==='fit') button.textContent='适应';
    }
    dialog.querySelector('[role=region]').setAttribute('aria-label','放大后的图片可拖动或滚动查看。');
  }
  document.body.append(dialog);

  const title = dialog.querySelector('h2');
  const viewport = dialog.querySelector('.figure-dialog__viewport');
  const image = dialog.querySelector('img');
  const zoomOut = dialog.querySelector('[data-action="out"]');
  const zoomIn = dialog.querySelector('[data-action="in"]');
  const fit = dialog.querySelector('[data-action="fit"]');
  const close = dialog.querySelector('[data-action="close"]');
  const scales = [1, 1.5, 2, 3, 4, 6];
  let opener;
  let zoom = 0;
  let imageWidth = 0;
  let imageHeight = 0;
  let drag;
  let pressedBackdrop = false;
  let closeTimer;

  function renderImage(preserveCenter = false) {
    if (!dialog.open || !imageWidth || !imageHeight) return;

    // Remember the center in image coordinates across changes in scale.
    const x = preserveCenter && image.width
      ? (viewport.scrollLeft + viewport.clientWidth / 2 - image.offsetLeft) / image.width
      : 0.5;
    const y = preserveCenter && image.height
      ? (viewport.scrollTop + viewport.clientHeight / 2 - image.offsetTop) / image.height
      : 0.5;
    const canvasPadding = parseFloat(getComputedStyle(image.parentElement).paddingLeft) * 2;
    const scale = Math.max(0, Math.min(
      (viewport.offsetWidth - canvasPadding) / imageWidth,
      (viewport.offsetHeight - canvasPadding) / imageHeight,
      1
    )) * scales[zoom];

    image.style.width = `${Math.round(imageWidth * scale)}px`;
    image.style.height = `${Math.round(imageHeight * scale)}px`;
    viewport.scrollLeft = image.offsetLeft + image.width * x - viewport.clientWidth / 2;
    viewport.scrollTop = image.offsetTop + image.height * y - viewport.clientHeight / 2;
    dialog.toggleAttribute('data-zoomed', zoom > 0);
    zoomOut.disabled = zoom === 0;
    fit.disabled = zoom === 0;
    zoomIn.disabled = zoom === scales.length - 1;
  }

  function setZoom(level) {
    const next = Math.max(0, Math.min(level, scales.length - 1));
    if (next === zoom) return;
    zoom = next;
    renderImage(true);
  }

  function closeFigure() {
    if (!dialog.open || dialog.hasAttribute('data-closing')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.close();
      return;
    }
    dialog.setAttribute('data-closing', '');
    closeTimer = window.setTimeout(() => dialog.close(), 180);
  }

  links.forEach((link) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', dialog.id);
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      const thumbnail = link.querySelector('img');
      const caption = link.closest('figure')?.querySelector('figcaption');
      title.textContent = caption?.textContent.trim() || 'Figure';
      image.alt = thumbnail?.alt || '';
      imageWidth = Number(thumbnail?.getAttribute('width')) || thumbnail?.naturalWidth || 0;
      imageHeight = Number(thumbnail?.getAttribute('height')) || thumbnail?.naturalHeight || 0;
      image.src = link.href;
      zoom = 0;
      document.documentElement.classList.add('figure-dialog-open');
      dialog.showModal();
      close.focus({ preventScroll: true });
      renderImage();
    });
  });

  image.addEventListener('load', () => {
    imageWidth = image.naturalWidth;
    imageHeight = image.naturalHeight;
    renderImage(true);
  });
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => renderImage(true)).observe(viewport, { box: 'border-box' });
  } else {
    window.addEventListener('resize', () => renderImage(true));
  }

  zoomOut.addEventListener('click', () => setZoom(zoom - 1));
  zoomIn.addEventListener('click', () => setZoom(zoom + 1));
  fit.addEventListener('click', () => setZoom(0));
  close.addEventListener('click', closeFigure);

  dialog.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const level = event.key === '0' ? 0
      : event.key === '+' || event.key === '=' ? zoom + 1
      : event.key === '-' || event.key === '−' ? zoom - 1
      : null;
    if (level === null) return;
    event.preventDefault();
    setZoom(level);
  });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeFigure();
  });
  dialog.addEventListener('pointerdown', (event) => {
    pressedBackdrop = event.target === dialog;
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && pressedBackdrop) closeFigure();
  });
  dialog.addEventListener('animationend', (event) => {
    if (event.target === dialog && dialog.hasAttribute('data-closing')) dialog.close();
  });
  dialog.addEventListener('close', () => {
    window.clearTimeout(closeTimer);
    dialog.removeAttribute('data-closing');
    dialog.removeAttribute('data-zoomed');
    document.documentElement.classList.remove('figure-dialog-open');
    opener?.focus({ preventScroll: true });
    opener = null;
  });

  viewport.addEventListener('pointerdown', (event) => {
    if (!zoom || event.pointerType !== 'mouse' || event.button !== 0 ||
        event.target === viewport) return;
    drag = {
      x: event.clientX,
      y: event.clientY,
      left: viewport.scrollLeft,
      top: viewport.scrollTop
    };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('is-panning');
  });
  viewport.addEventListener('pointermove', (event) => {
    if (!drag) return;
    viewport.scrollLeft = drag.left + drag.x - event.clientX;
    viewport.scrollTop = drag.top + drag.y - event.clientY;
  });
  viewport.addEventListener('lostpointercapture', () => {
    drag = undefined;
    viewport.classList.remove('is-panning');
  });
})();
