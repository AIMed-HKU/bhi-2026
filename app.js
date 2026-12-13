'use strict';
(() => {
  const config = window.BHI_CONFIG;
  const toast = document.querySelector('#toast');
  let toastTimer;
  const showToast = message => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  };
  const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m9 9-3 3 3 3m6-6 3 3-3 3"/></svg>';
  const safeUrl = value => {
    try { const u = new URL(value); return u.protocol === 'https:' ? u.href : null; } catch { return null; }
  };
  for (const demo of config.demos) {
    const article = document.createElement('article');
    const url = safeUrl(demo.url);
    const active = demo.available && Boolean(url);
    article.className = 'demo-card' + (active ? '' : ' is-pending');
    article.dataset.demo = demo.number;
    article.innerHTML = '<div class="demo-top"><span class="demo-label"></span>' + (active ? '<span class="demo-icon">' + icon + '</span>' : '<span class="pending-status">Coming soon</span>') + '</div><h3></h3><p class="demo-description"></p><div class="demo-tags"></div><p class="demo-note"></p>';
    article.querySelector('.demo-label').textContent = demo.label;
    article.querySelector('h3').textContent = demo.title;
    article.querySelector('.demo-description').textContent = demo.description;
    article.querySelector('.demo-note').textContent = demo.note;
    for (const tag of demo.tags) {
      const chip = document.createElement('span'); chip.textContent = tag;
      article.querySelector('.demo-tags').append(chip);
    }
    if (!demo.tags.length) article.querySelector('.demo-tags').remove();
    const action = document.createElement(active ? 'a' : 'button');
    action.className = 'button ' + (demo.number === '03' ? 'button-purple' : 'button-primary');
    if (active) {
      action.href = url; action.target = '_blank'; action.rel = 'noopener noreferrer';
      action.textContent = 'Open in Colab';
      action.setAttribute('aria-label', 'Open ' + demo.label + ' in Colab (new tab)');
    } else { action.disabled = true; action.textContent = 'Notebook coming soon'; }
    article.append(action);
    const qr = document.createElement('figure');
    qr.className = 'demo-qr';
    if (active && demo.qrImage) {
      const qrLink = document.createElement('a');
      qrLink.href = url; qrLink.target = '_blank'; qrLink.rel = 'noopener noreferrer';
      qrLink.setAttribute('aria-label', 'Open ' + demo.label + ' in Colab using its QR code (new tab)');
      const image = document.createElement('img');
      image.src = demo.qrImage;
      image.alt = demo.label + ' QR code: ' + demo.title;
      image.width = 180; image.height = 180;
      qrLink.append(image);
      const caption = document.createElement('figcaption');
      caption.textContent = 'Scan to open in Colab';
      qr.append(qrLink, caption);
    } else {
      qr.classList.add('is-pending');
      const caption = document.createElement('figcaption');
      caption.textContent = 'QR code coming soon';
      qr.append(caption);
    }
    article.append(qr);
    document.querySelector('#demo-grid').append(article);
  }
  const siteUrl = safeUrl(config.siteUrl);
  if (!siteUrl) throw new Error('Set a valid HTTPS siteUrl in config.js.');
  document.querySelectorAll('[data-site-link]').forEach(link => {
    link.href = siteUrl;
    link.textContent = siteUrl.replace(/^https:\/\//, '');
  });
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(siteUrl); showToast('Link copied.'); }
    catch { showToast('Copy this address: ' + siteUrl); }
  }));
})();
