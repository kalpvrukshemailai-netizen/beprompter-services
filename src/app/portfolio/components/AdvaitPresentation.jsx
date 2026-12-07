import React, { useCallback, useRef, useState } from 'react';
import { InteractiveGallery } from './InteractiveGallery.jsx';

export function AdvaitHeroArtwork({ project, compact = false, priority = false, onOpenLightbox, onSelectView }) {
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

  const [homeDesktop, treatmentsDesktop, bookingDesktop] = project.screenshots;

  if (compact) {
    return (
      <div className="advait-artwork compact">
        <div className="advait-halo halo-a" aria-hidden="true" />
        <div className="advait-halo halo-b" aria-hidden="true" />
        <svg className="advait-botanical-svg" viewBox="0 0 400 260" aria-hidden="true">
          <path d="M25 235 C70 165, 110 110, 145 35" />
          <path d="M58 188 C90 170, 115 178, 132 195" />
          <path d="M88 140 C65 120, 48 118, 32 128" />
          <path d="M365 25 C330 95, 315 155, 345 235" />
        </svg>

        <div className="advait-hero-shot">
          <div className="advait-frame-chrome" aria-hidden="true"><i /><i /><i /></div>
          <img
            src={homeDesktop.src}
            alt="Advait Clinic homepage — personalized Ayurvedic and holistic treatments"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="advait-treatments-shot">
          <img
            src={treatmentsDesktop.src}
            alt="Advait Clinic comprehensive natural healing treatments grid"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="advait-booking-shot">
          <img
            src={bookingDesktop.src}
            alt="Advait Clinic consultation booking form"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="advait-stamp">
          <span>100% NATURAL</span>
          <i />
          <span>5,000+ PATIENTS</span>
          <b>AYURVEDA</b>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="advait-artwork advait-hero-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--px': pointer.x.toFixed(3), '--py': pointer.y.toFixed(3) }}
    >
      <div className="advait-halo halo-a" aria-hidden="true" />
      <div className="advait-halo halo-b" aria-hidden="true" />
      <svg className="advait-botanical-svg" viewBox="0 0 800 560" aria-hidden="true">
        <path d="M38 520 C115 360, 190 220, 255 55" />
        <path d="M98 410 C158 380, 212 396, 245 432" />
        <path d="M150 302 C108 265, 68 258, 36 276" />
        <path d="M742 36 C672 185, 650 325, 705 510" />
        <path d="M688 180 C636 165, 598 182, 574 214" />
      </svg>
      <span className="advait-botanical-tag" aria-hidden="true">HOLISTIC AYURVEDIC CARE</span>

      <button
        type="button"
        className="advait-hero-shot advait-hero-interactive"
        onClick={() => onOpenLightbox?.(0)}
        aria-label="Inspect Advait Clinic Desktop Homepage fullscreen"
      >
        <div className="advait-frame-chrome" aria-hidden="true">
          <i /><i /><i />
          <span>the-advait-clinico.netlify.app</span>
        </div>
        <img
          src={homeDesktop.src}
          alt="Advait Clinic desktop homepage featuring Ayurvedic holistic care"
          decoding="async"
        />
        <span className="advait-shot-tag">01 · HOMEPAGE — INSPECT FULLSCREEN ⤢</span>
      </button>

      <div className="hero-secondary-rail" data-no-deck-swipe="true">
        <button
          type="button"
          className="advait-treatments-shot advait-hero-interactive"
          onClick={() => onSelectView?.('treatments')}
          aria-label="Jump to Treatments view in gallery"
        >
          <img
            src={treatmentsDesktop.src}
            alt="Advait Clinic natural healing treatments directory"
            decoding="async"
          />
          <span className="advait-shot-tag">02 · TREATMENTS</span>
        </button>

        <button
          type="button"
          className="advait-booking-shot advait-hero-interactive"
          onClick={() => onSelectView?.('consultation')}
          aria-label="Jump to Consultation Booking view in gallery"
        >
          <img
            src={bookingDesktop.src}
            alt="Advait Clinic consultation booking portal"
            decoding="async"
          />
          <span className="advait-shot-tag">03 · CONSULTATION</span>
        </button>
      </div>

      <div className="advait-stamp">
        <span>100% NATURAL</span>
        <i />
        <span>5,000+ PATIENTS</span>
        <b>AYURVEDA</b>
      </div>
      <div className="advait-art-caption">Serene botanical design for personalized Ayurvedic healing</div>
    </div>
  );
}

export function AdvaitPresentation({ project, onLightboxChange, renderHeroLeft }) {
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
    <div className="advait-presentation">
      <section className="project-stage has-real-shots advait-stage">
        {renderHeroLeft()}
        <div className="project-visual">
          <AdvaitHeroArtwork
            project={project}
            onOpenLightbox={handleOpenLightbox}
            onSelectView={handleSelectFromHero}
          />
        </div>
      </section>

      <InteractiveGallery
        project={project}
        sectionId="advait-gallery"
        sectionRef={galleryRef}
        selectedViewId={selectedViewId}
        onSelectView={setSelectedViewId}
        onLightboxChange={onLightboxChange}
        lightboxRequest={lightboxRequest}
      />
    </div>
  );
}
