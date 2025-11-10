
window.addEventListener('load', () => {
  console.log("Page chargée ✅");
  addTabindexToFigures();
  addFigureEventListeners();
  setupLightbox();
});

function addTabindexToFigures() {
  const figures = document.querySelectorAll('#galerie figure');
  for (let i = 0; i < figures.length; i++) {
    const fig = figures[i];
    fig.setAttribute('tabindex', '0');
    fig.setAttribute('role', 'button');
  }
  console.log(`Ajouté tabindex à ${figures.length} figures.`);
}

function addFigureEventListeners() {
  const figures = document.querySelectorAll('#galerie figure');
  figures.forEach(fig => {
    fig.addEventListener('mouseover', highlight);
    fig.addEventListener('mouseleave', removeHighlight);

    fig.addEventListener('focus', highlight);
    fig.addEventListener('blur', removeHighlight);

    fig.addEventListener('click', openFromFigure);

    fig.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault(); // empêcher le scroll sur espace
        openFromFigure.call(this, ev);
      }
    });
  });
}

function highlight(event) {
  const fig = event.currentTarget;
  fig.style.borderColor = ''; // CSS gère, inutile mais OK
  const caption = fig.querySelector('figcaption');
  if (caption) {
    console.log("Survol ou focus sur :", caption.textContent);
  } else {
    console.log("Survol/focus sur une image sans légende.");
  }
}

function removeHighlight(event) {
  const fig = event.currentTarget;
  fig.style.borderColor = '';
  console.log("Fin du survol ou perte du focus.");
}

function setupLightbox() {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('closeBtn');

  lb.addEventListener('click', function (ev) {
    if (ev.target === lb || ev.target === closeBtn) {
      closeLightbox();
    }
  });

  window.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !lb.classList.contains('hidden')) {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lb.classList.add('hidden');
    lbImg.src = '';
    lbImg.alt = '';
    lbCaption.textContent = '';
    const activeFigure = document.querySelector('#galerie figure[aria-current="true"]');
    if (activeFigure) {
      activeFigure.focus();
      activeFigure.removeAttribute('aria-current');
    }
  }

  window.__openLightbox = function (src, alt, caption, openerFigure) {
    lb.classList.remove('hidden');
    lbImg.src = src;
    lbImg.alt = alt || caption || 'Aperçu';
    lbCaption.textContent = caption || '';
    if (openerFigure) {
      const prev = document.querySelector('#galerie figure[aria-current="true"]');
      if (prev) prev.removeAttribute('aria-current');
      openerFigure.setAttribute('aria-current', 'true');
    }
    const closeBtnEl = document.getElementById('closeBtn');
    if (closeBtnEl) closeBtnEl.focus();
  };

  closeBtn.addEventListener('click', closeLightbox);
}

function openFromFigure(ev) {
  const fig = ev.currentTarget;
  const img = fig.querySelector('img');
  const caption = fig.querySelector('figcaption') ? fig.querySelector('figcaption').textContent : '';
  if (img && img.src) {
    if (typeof window.__openLightbox === 'function') {
      window.__openLightbox(img.src, img.alt, caption, fig);
      console.log('Lightbox ouverte pour :', caption || img.alt);
    }
  }
}
