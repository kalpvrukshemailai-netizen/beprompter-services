import React, { useCallback, useRef, useState } from 'react';
import { InteractiveGallery } from './InteractiveGallery.jsx';

export function VeerHeroArtwork({ project, compact = false, priority = false, onOpenLightbox, onSelectView }) {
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

  const [homeDesktop, collectionsDesktop, productDesktop] = project.screenshots;

  if (compact) {
    return (
      <div className="veer-artwork compact">
        <div className="gold-orbit orbit-one" aria-hidden="true" />
        <div className="gold-orbit orbit-two" aria-hidden="true" />
        <div className="veer-hero-shot">
          <div className="veer-frame-chrome" aria-hidden="true"><i /><i /><i /></div>
          <img src={homeDesktop.src} alt="VEER ELEGANCE website homepage" loading={priority ? 'eager' : 'lazy'} decoding="async" />
        </div>
        <div className="veer-side-shot collection">
          <img src={collectionsDesktop.src} alt="VEER ELEGANCE collections page" loading={priority ? 'eager' : 'lazy'} decoding="async" />
        </div>
        <div className="veer-side-shot product">
          <img src={productDesktop.src} alt="VEER ELEGANCE product detail page" loading={priority ? 'eager' : 'lazy'} decoding="async" />
        </div>
        <div className="veer-stamp">
          <span>ANTI-TARNISH</span>
          <i />
          <span>EVERYDAY</span>
          <b>JEWELLERY</b>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="veer-artwork veer-hero-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--px': pointer.x.toFixed(3), '--py': pointer.y.toFixed(3) }}
    >
      <div className="gold-orbit orbit-one" aria-hidden="true" />
      <div className="gold-orbit orbit-two" aria-hidden="true" />

      <button
        type="button"
        className="veer-hero-shot veer-hero-interactive"
        onClick={() => onOpenLightbox?.(0)}
        aria-label="Inspect VEER ELEGANCE Desktop Homepage fullscreen"
      >
        <div className="veer-frame-chrome" aria-hidden="true">
          <i /><i /><i />
          <span>veerelegance.com</span>
        </div>
        <img src={homeDesktop.src} alt="VEER ELEGANCE website homepage" decoding="async" />
        <span className="veer-shot-tag">01 · HOMEPAGE — INSPECT FULLSCREEN ⤢</span>
      </button>

      <div className="hero-secondary-rail" data-no-deck-swipe="true">
        <button
          type="button"
          className="veer-side-shot collection veer-hero-interactive"
          onClick={() => onSelectView?.('collections')}
          aria-label="Jump to Collections view in gallery"
        >
          <img src={collectionsDesktop.src} alt="VEER ELEGANCE collections page" decoding="async" />
          <span className="veer-shot-tag">02 · COLLECTIONS</span>
        </button>

        <button
          type="button"
          className="veer-side-shot product veer-hero-interactive"
          onClick={() => onSelectView?.('product')}
          aria-label="Jump to Product Detail view in gallery"
        >
          <img src={productDesktop.src} alt="VEER ELEGANCE product detail page" decoding="async" />
          <span className="veer-shot-tag">03 · PRODUCT DETAIL</span>
        </button>
      </div>

      <div className="veer-stamp">
        <span>ANTI-TARNISH</span>
        <i />
        <span>EVERYDAY</span>
        <b>JEWELLERY</b>
      </div>
      <div className="artwork-caption">A storefront shaped around everyday elegance</div>
    </div>
  );
}

export function VeerPresentation({ project, onLightboxChange, renderHeroLeft }) {
  const [selectedViewId, setSelectedViewId] = useState('desktop');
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
    <div className="veer-presentation">
      <section className="project-stage has-real-shots veer-stage">
        {renderHeroLeft()}
        <div className="project-visual">
          <VeerHeroArtwork
            project={project}
            onOpenLightbox={handleOpenLightbox}
            onSelectView={handleSelectFromHero}
          />
        </div>
      </section>

      <InteractiveGallery
        project={project}
        sectionId="veer-gallery"
        sectionRef={galleryRef}
        selectedViewId={selectedViewId}
        onSelectView={setSelectedViewId}
        onLightboxChange={onLightboxChange}
        lightboxRequest={lightboxRequest}
      />
    </div>
  );
}
