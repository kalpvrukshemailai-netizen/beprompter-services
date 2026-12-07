import React, { useCallback, useRef, useState } from 'react';
import { InteractiveGallery } from './InteractiveGallery.jsx';

export function HskHeroArtwork({ project, compact = false, priority = false, onOpenLightbox, onSelectView }) {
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

  const [homeDesktop, matrixDesktop, consultationDesktop] = project.screenshots;

  if (compact) {
    return (
      <div className="hsk-artwork compact">
        <div className="hsk-blueprint-grid" aria-hidden="true" />
        <div className="hsk-axis-line axis-h" aria-hidden="true" />
        <div className="hsk-axis-line axis-v" aria-hidden="true" />

        <div className="hsk-hero-shot">
          <div className="hsk-frame-chrome" aria-hidden="true"><i /><i /><i /></div>
          <img
            src={homeDesktop.src}
            alt="HSK Builder Group homepage — restrained architecture, four bespoke residences"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="hsk-matrix-shot">
          <img
            src={matrixDesktop.src}
            alt="HSK Builders property comparison matrix"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="hsk-consult-shot">
          <img
            src={consultationDesktop.src}
            alt="HSK Builders private project consultation"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="hsk-stamp">
          <span>HSK-AMD-01</span>
          <i />
          <span>8,100 SQ. M.</span>
          <b>AHMEDABAD</b>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="hsk-artwork hsk-hero-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--px': pointer.x.toFixed(3), '--py': pointer.y.toFixed(3) }}
    >
      <div className="hsk-blueprint-grid" aria-hidden="true" />
      <div className="hsk-axis-line axis-h" aria-hidden="true" />
      <div className="hsk-axis-line axis-v" aria-hidden="true" />
      <span className="hsk-coord coord-tl" aria-hidden="true">23.0225° N · 72.4682° E</span>
      <span className="hsk-coord coord-tr" aria-hidden="true">ELEV. +36.0 M</span>

      <button
        type="button"
        className="hsk-hero-shot hsk-hero-interactive"
        onClick={() => onOpenLightbox?.(0)}
        aria-label="Inspect HSK Builders Desktop Homepage fullscreen"
      >
        <div className="hsk-frame-chrome" aria-hidden="true">
          <i /><i /><i />
          <span>hsk.beprompter.services</span>
        </div>
        <img
          src={homeDesktop.src}
          alt="HSK Builder Group desktop homepage featuring restrained architecture"
          decoding="async"
        />
        <span className="hsk-shot-tag">01 · HOMEPAGE — INSPECT FULLSCREEN ⤢</span>
      </button>

      <div className="hero-secondary-rail" data-no-deck-swipe="true">
        <button
          type="button"
          className="hsk-matrix-shot hsk-hero-interactive"
          onClick={() => onSelectView?.('matrix')}
          aria-label="Jump to Comparison Matrix in gallery"
        >
          <img
            src={matrixDesktop.src}
            alt="HSK Builders property comparison matrix"
            decoding="async"
          />
          <span className="hsk-shot-tag">02 · COMPARISON MATRIX</span>
        </button>

        <button
          type="button"
          className="hsk-consult-shot hsk-hero-interactive"
          onClick={() => onSelectView?.('consultation')}
          aria-label="Jump to Consultation view in gallery"
        >
          <img
            src={consultationDesktop.src}
            alt="HSK Builders private project consultation"
            decoding="async"
          />
          <span className="hsk-shot-tag">03 · CONSULTATION</span>
        </button>
      </div>

      <div className="hsk-stamp">
        <span>HSK-AMD-01</span>
        <i />
        <span>8,100 SQ. M.</span>
        <b>AHMEDABAD</b>
      </div>
      <div className="hsk-art-caption">Restrained architecture, structured for private residential advisory</div>
    </div>
  );
}

export function HskPresentation({ project, onLightboxChange, renderHeroLeft }) {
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
    <div className="hsk-presentation">
      <section className="project-stage has-real-shots hsk-stage">
        {renderHeroLeft()}
        <div className="project-visual">
          <HskHeroArtwork
            project={project}
            onOpenLightbox={handleOpenLightbox}
            onSelectView={handleSelectFromHero}
          />
        </div>
      </section>

      <InteractiveGallery
        project={project}
        sectionId="hsk-gallery"
        sectionRef={galleryRef}
        selectedViewId={selectedViewId}
        onSelectView={setSelectedViewId}
        onLightboxChange={onLightboxChange}
        lightboxRequest={lightboxRequest}
      />
    </div>
  );
}
