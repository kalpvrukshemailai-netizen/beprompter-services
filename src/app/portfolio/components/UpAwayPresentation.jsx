import React, { useCallback, useRef, useState } from 'react';
import { InteractiveGallery } from './InteractiveGallery.jsx';

export function UpAwayHeroArtwork({ project, compact = false, priority = false, onOpenLightbox, onSelectView }) {
  const stageRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((event) => {
    if (compact || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
  }, [compact]);

  const handleMouseLeave = useCallback(() => {
    if (!compact) setPointer({ x: 0, y: 0 });
  }, [compact]);

  const [homeDesktop, shopDesktop, productDesktop] = project.screenshots;

  if (compact) {
    return (
      <div className="upaway-artwork compact">
        <div className="upaway-balloon orb-burgundy" aria-hidden="true" />
        <div className="upaway-balloon orb-rose" aria-hidden="true" />
        <div className="upaway-balloon orb-gold" aria-hidden="true" />
        <svg className="upaway-strings" viewBox="0 0 400 260" aria-hidden="true">
          <path d="M335 76 C338 125, 318 168, 326 245" />
          <path d="M58 64 C52 115, 70 155, 62 238" />
        </svg>

        <div className="upaway-hero-shot">
          <div className="upaway-frame-chrome" aria-hidden="true"><i /><i /><i /></div>
          <img
            src={homeDesktop.src}
            alt="UP& AWAY flagship homepage — Big feelings. Better balloons."
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="upaway-shop-shot">
          <img
            src={shopDesktop.src}
            alt="UP& AWAY Shop balloons catalog"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="upaway-product-shot">
          <img
            src={productDesktop.src}
            alt="UP& AWAY Midnight Chrome Series product detail"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="upaway-stamp">
          <span>PLAYFUL</span>
          <i />
          <span>LUXURY</span>
          <b>BOUQUETS</b>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="upaway-artwork upaway-hero-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--px': pointer.x.toFixed(3), '--py': pointer.y.toFixed(3) }}
    >
      <div className="upaway-hero-glow" aria-hidden="true" />
      <div className="upaway-balloon orb-burgundy" aria-hidden="true" />
      <div className="upaway-balloon orb-rose" aria-hidden="true" />
      <div className="upaway-balloon orb-gold" aria-hidden="true" />
      <div className="upaway-balloon orb-pearl" aria-hidden="true" />
      <svg className="upaway-strings" viewBox="0 0 800 560" aria-hidden="true">
        <path d="M688 125 C696 225, 650 325, 668 510" />
        <path d="M108 118 C92 218, 130 330, 114 505" />
        <path d="M430 72 C442 150, 412 225, 424 320" />
      </svg>

      <button
        type="button"
        className="upaway-hero-shot upaway-hero-interactive"
        onClick={() => onOpenLightbox?.(0)}
        aria-label="Inspect UP& AWAY Desktop Homepage fullscreen"
      >
        <div className="upaway-frame-chrome" aria-hidden="true">
          <i /><i /><i />
          <span>balloon.beprompter.services</span>
        </div>
        <img
          src={homeDesktop.src}
          alt="UP& AWAY desktop homepage featuring Big feelings. Better balloons."
          decoding="async"
        />
        <span className="upaway-shot-tag">01 · HOMEPAGE — INSPECT FULLSCREEN ⤢</span>
      </button>

      <div className="hero-secondary-rail" data-no-deck-swipe="true">
        <button
          type="button"
          className="upaway-shop-shot upaway-hero-interactive"
          onClick={() => onSelectView?.('shop')}
          aria-label="Jump to Shop view in gallery"
        >
          <img
            src={shopDesktop.src}
            alt="UP& AWAY Shop balloons catalog view"
            decoding="async"
          />
          <span className="upaway-shot-tag">02 · SHOP</span>
        </button>

        <button
          type="button"
          className="upaway-product-shot upaway-hero-interactive"
          onClick={() => onSelectView?.('product')}
          aria-label="Jump to Product Detail view in gallery"
        >
          <img
            src={productDesktop.src}
            alt="UP& AWAY Midnight Chrome Series product view"
            decoding="async"
          />
          <span className="upaway-shot-tag">03 · PRODUCT DETAIL</span>
        </button>
      </div>

      <div className="upaway-stamp">
        <span>PLAYFUL</span>
        <i />
        <span>LUXURY</span>
        <b>BALLOONS</b>
      </div>
      <div className="upaway-art-caption">Big feelings, elevated in burgundy, rose &amp; gold</div>
    </div>
  );
}

export function UpAwayPresentation({ project, onLightboxChange, renderHeroLeft }) {
  const [selectedViewId, setSelectedViewId] = useState('shop');
  const [lightboxRequest, setLightboxRequest] = useState(null);
  const galleryRef = useRef(null);

  const handleSelectFromHero = useCallback((viewId) => {
    setSelectedViewId(viewId);
    galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleOpenLightbox = useCallback((index) => {
    setLightboxRequest({ index, nonce: Date.now() });
  }, []);

  return (
    <div className="upaway-presentation">
      <section className="project-stage has-real-shots upaway-stage">
        {renderHeroLeft()}
        <div className="project-visual">
          <UpAwayHeroArtwork
            project={project}
            onOpenLightbox={handleOpenLightbox}
            onSelectView={handleSelectFromHero}
          />
        </div>
      </section>

      <InteractiveGallery
        project={project}
        sectionId="upaway-gallery"
        sectionRef={galleryRef}
        selectedViewId={selectedViewId}
        onSelectView={setSelectedViewId}
        onLightboxChange={onLightboxChange}
        lightboxRequest={lightboxRequest}
      />
    </div>
  );
}
