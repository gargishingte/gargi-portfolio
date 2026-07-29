(() => {
  function initializeLightbox() {
    if (document.querySelector('.image-lightbox')) return;

    const style = document.createElement('style');
    style.textContent = `
      img.lightbox-enabled { cursor: zoom-in; }
      .image-lightbox {
        width: 100vw;
        max-width: none;
        height: 100vh;
        max-height: none;
        margin: 0;
        padding: 28px;
        border: 0;
        background: rgba(15, 15, 15, .72);
        color: #fcfbf4;
        overflow: hidden;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }
      .image-lightbox[open] {
        display: grid;
        grid-template-rows: auto 1fr;
      }
      .image-lightbox::backdrop { background: rgba(15, 15, 15, .28); }
      .image-lightbox__close {
        justify-self: end;
        min-height: 44px;
        padding: 9px 16px;
        border: 1px solid rgba(247, 247, 245, .7);
        border-radius: 100px;
        background: transparent;
        color: inherit;
        font: 600 13px "Supreme", "DM Sans", sans-serif;
        cursor: pointer;
      }
      .image-lightbox__figure {
        min-height: 0;
        margin: 12px 0 0;
        display: grid;
        grid-template-rows: minmax(0, 1fr) auto;
        place-items: center;
        gap: 12px;
      }
      .image-lightbox__image {
        width: auto;
        max-width: 94vw;
        height: auto;
        max-height: 82vh;
        object-fit: contain;
        cursor: default;
      }
      .image-lightbox__caption {
        max-width: 760px;
        min-height: 18px;
        text-align: center;
        font: 13px/1.4 "Supreme", "DM Sans", sans-serif;
        opacity: .82;
      }
      @media (max-width: 620px) {
        .image-lightbox { padding: 18px; }
        .image-lightbox__image { max-width: 96vw; max-height: 78vh; }
      }
      @media (prefers-reduced-transparency: reduce) {
        .image-lightbox {
          background: rgba(34, 34, 34, .96);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
      }
    `;
    document.head.append(style);

    const dialog = document.createElement('dialog');
    dialog.className = 'image-lightbox';
    dialog.setAttribute('aria-label', 'Expanded image');
    dialog.innerHTML = `
      <button class="image-lightbox__close" type="button">Close</button>
      <figure class="image-lightbox__figure">
        <img class="image-lightbox__image" alt="" />
        <figcaption class="image-lightbox__caption"></figcaption>
      </figure>
    `;
    document.body.append(dialog);

    const enlargedImage = dialog.querySelector('.image-lightbox__image');
    const caption = dialog.querySelector('.image-lightbox__caption');
    const closeButton = dialog.querySelector('.image-lightbox__close');
    let triggerImage = null;

    function prepareImages(root = document) {
      const images = root.matches?.('img:not([data-no-lightbox])')
        ? [root]
        : root.querySelectorAll('img:not([data-no-lightbox])');
      images.forEach((image) => {
        if (image.closest('.image-lightbox')) return;
        image.classList.add('lightbox-enabled');
        image.title ||= 'View larger';
        if (!image.closest('a, button')) {
          image.tabIndex = 0;
          image.setAttribute('role', 'button');
          image.setAttribute('aria-label', `View larger: ${image.alt || 'image'}`);
        }
      });
    }

    function openLightbox(image) {
      triggerImage = image;
      enlargedImage.src = image.currentSrc || image.src;
      enlargedImage.alt = image.alt || '';
      caption.textContent = image.alt || '';
      document.body.style.overflow = 'hidden';
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      closeButton.focus();
    }

    function closeLightbox() {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
        document.body.style.overflow = '';
        triggerImage?.focus();
      }
    }

    prepareImages();
    new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) prepareImages(node);
        });
      });
    }).observe(document.body, { childList: true, subtree: true });

    document.addEventListener('click', (event) => {
      const image = event.target.closest?.('img.lightbox-enabled');
      if (!image || image.closest('.image-lightbox')) return;
      event.preventDefault();
      event.stopPropagation();
      openLightbox(image);
    }, true);

    document.addEventListener('keydown', (event) => {
      const image = event.target.closest?.('img.lightbox-enabled');
      if (!image || image.closest('a, button')) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(image);
      }
    });

    closeButton.addEventListener('click', closeLightbox);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeLightbox();
    });
    dialog.addEventListener('close', () => {
      document.body.style.overflow = '';
      enlargedImage.removeAttribute('src');
      triggerImage?.focus();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLightbox, { once: true });
  } else {
    initializeLightbox();
  }
})();
