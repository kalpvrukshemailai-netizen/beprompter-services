import React, { useCallback, useRef, useState } from 'react';
import { InteractiveGallery } from './InteractiveGallery.jsx';

export function AarohHeroArtwork({ project, compact = false, priority = false, onOpenLightbox, onSelectView }) {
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

  const [homeDesktop, productDesktop, explorerDesktop] = project.screenshots;

  if (compact) {
    return (
      <div className="aaroh-artwork compact">
        <div className="aaroh-sonar sonar-a" aria-hidden="true" />
        <div className="aaroh-sonar sonar-b" aria-hidden="true" />
        <div className="aaroh-ruler" aria-hidden="true" />

        <div className="aaroh-hero-shot">
          <div className="aaroh-frame-chrome" aria-hidden="true"><i /><i /><i /></div>
          <img
            src={homeDesktop.src}
            alt="AAROH homepage — They grow every day. Make every inch count."
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="aaroh-product-shot">
          <img
            src={productDesktop.src}
            alt="Aaroh One ultrasonic height device product page"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="aaroh-explorer-shot">
          <img
            src={explorerDesktop.src}
            alt="Aaroh One interactive hardware explorer"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="aaroh-stamp">
          <span>0.1 CM</span>
          <i />
          <span>ULTRASONIC</span>
          <b>AAROH ONE</b>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="aaroh-artwork aaroh-hero-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--px': pointer.x.toFixed(3), '--py': pointer.y.toFixed(3) }}
    >
      <div className="aaroh-sonar sonar-a" aria-hidden="true" />
      <div className="aaroh-sonar sonar-b" aria-hidden="true" />
      <div className="aaroh-ruler" aria-hidden="true" />
      <span className="aaroh-milestone-tag" aria-hidden="true">EVERY INCH, A NEW MILESTONE</span>

      <button
        type="button"
        className="aaroh-hero-shot aaroh-hero-interactive"
        onClick={() => onOpenLightbox?.(0)}
        aria-label="Inspect AAROH Desktop Homepage fullscreen"
      >
        <div className="aaroh-frame-chrome" aria-hidden="true">
          <i /><i /><i />
          <span>aarohs.com</span>
        </div>
        <img
          src={homeDesktop.src}
          alt="AAROH desktop homepage featuring They grow every day"
          decoding="async"
        />
        <span className="aaroh-shot-tag">01 · HOMEPAGE — INSPECT FULLSCREEN ⤢</span>
      </button>

      <div className="hero-secondary-rail" data-no-deck-swipe="true">
        <button
          type="button"
          className="aaroh-product-shot aaroh-hero-interactive"
          onClick={() => onSelectView?.('product')}
          aria-label="Jump to Product Overview in gallery"
        >
          <img
            src={productDesktop.src}
            alt="Aaroh One product overview page"
            decoding="async"
          />
          <span className="aaroh-shot-tag">02 · PRODUCT OVERVIEW</span>
        </button>

        <button
          type="button"
          className="aaroh-explorer-shot aaroh-hero-interactive"
          onClick={() => onSelectView?.('explorer')}
          aria-label="Jump to Hardware Explorer in gallery"
        >
          <img
            src={explorerDesktop.src}
            alt="Aaroh One interactive hardware explorer"
            decoding="async"
          />
          <span className="aaroh-shot-tag">03 · HARDWARE EXPLORER</span>
        </button>
      </div>

      <div className="aaroh-stamp">
        <span>0.1 CM</span>
        <i />
        <span>ULTRASONIC</span>
        <b>AAROH ONE</b>
      </div>
      <div className="aaroh-art-caption">Warm milestones &amp; ultrasonic hardware precision</div>
    </div>
  );
}

export function AarohPresentation({ project, onLightboxChange, renderHeroLeft }) {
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
    <div className="aaroh-presentation">
      <section className="project-stage has-real-shots aaroh-stage">
        {renderHeroLeft()}
        <div className="project-visual">
          <AarohHeroArtwork
            project={project}
            onOpenLightbox={handleOpenLightbox}
            onSelectView={handleSelectFromHero}
          />
        </div>
      </section>

      <InteractiveGallery
        project={project}
        sectionId="aaroh-gallery"
        sectionRef={galleryRef}
        selectedViewId={selectedViewId}
        onSelectView={setSelectedViewId}
        onLightboxChange={onLightboxChange}
        lightboxRequest={lightboxRequest}
      />
    </div>
  );
}
