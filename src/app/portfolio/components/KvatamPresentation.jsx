import React, { useCallback, useRef, useState } from 'react';
import { InteractiveGallery } from './InteractiveGallery.jsx';

export function KvatamHeroArtwork({ project, compact = false, priority = false, onSelectView }) {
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

  const [homeDesktop, showroomDesktop, foundersDesktop] = project.screenshots;

  if (compact) {
    return (
      <div className="kvatam-artwork compact">
        <div className="kvatam-facet facet-a" />
        <div className="kvatam-facet facet-b" />
        <div className="kvatam-facet facet-c" />
        <div className="kvatam-compact-glow" />
        <div className="kvatam-hero-shot">
          <div className="kvatam-frame-chrome" aria-hidden="true"><i /><i /><i /></div>
          <img
            src={homeDesktop.src}
            alt="Kvatam & Co rough and polished diamond trading homepage"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="kvatam-detail-shot">
          <img
            src={showroomDesktop.src}
            alt="Kvatam & Co diamond specification and showroom detail"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="kvatam-founder-shot">
          <img
            src={foundersDesktop.src}
            alt="Kvatam & Co founders section"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="kvatam-stamp">
          <span>ROUGH</span>
          <i />
          <span>POLISHED</span>
          <b>DIAMONDS</b>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="kvatam-artwork kvatam-hero-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--px': pointer.x.toFixed(3), '--py': pointer.y.toFixed(3) }}
    >
      <div className="kvatam-facet facet-a" />
      <div className="kvatam-facet facet-b" />
      <div className="kvatam-facet facet-c" />
      <div className="kvatam-hero-grid" aria-hidden="true" />

      <button
        type="button"
        className="kvatam-hero-shot kvatam-hero-interactive"
        onClick={() => onSelectView?.('desktop')}
        aria-label="Inspect Desktop Homepage in gallery"
      >
        <div className="kvatam-frame-chrome" aria-hidden="true">
          <i /><i /><i />
          <span>kvatam.vercel.app</span>
        </div>
        <img
          src={homeDesktop.src}
          alt="Kvatam & Co desktop homepage featuring Rough & Polished Diamonds"
          decoding="async"
        />
        <span className="kvatam-shot-tag">01 · HOMEPAGE</span>
      </button>

      <div className="hero-secondary-rail" data-no-deck-swipe="true">
        <button
          type="button"
          className="kvatam-detail-shot kvatam-hero-interactive"
          onClick={() => onSelectView?.('showroom')}
          aria-label="Inspect Diamond Showroom in gallery"
        >
          <img
            src={showroomDesktop.src}
            alt="Kvatam & Co in-showroom diamond inspection detail"
            decoding="async"
          />
          <span className="kvatam-shot-tag">02 · SHOWROOM</span>
        </button>

        <button
          type="button"
          className="kvatam-founder-shot kvatam-hero-interactive"
          onClick={() => onSelectView?.('founders')}
          aria-label="Inspect Founders view in gallery"
        >
          <img
            src={foundersDesktop.src}
            alt="Kvatam & Co founders overview"
            decoding="async"
          />
          <span className="kvatam-shot-tag">03 · FOUNDERS</span>
        </button>
      </div>

      <div className="kvatam-stamp">
        <span>ROUGH</span>
        <i />
        <span>POLISHED</span>
        <b>DIAMONDS</b>
      </div>
      <div className="kvatam-art-caption">A refined digital showroom for the diamond trade</div>
    </div>
  );
}

export function KvatamPresentation({ project, onLightboxChange, renderHeroLeft }) {
  const [selectedViewId, setSelectedViewId] = useState('desktop');
  const galleryRef = useRef(null);

  const handleSelectFromHero = useCallback((viewId) => {
    setSelectedViewId(viewId);
    galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="kvatam-presentation">
      <section className="project-stage has-real-shots kvatam-stage">
        {renderHeroLeft()}
        <div className="project-visual">
          <KvatamHeroArtwork project={project} onSelectView={handleSelectFromHero} />
        </div>
      </section>

      <InteractiveGallery
        project={project}
        sectionId="kvatam-gallery"
        sectionRef={galleryRef}
        selectedViewId={selectedViewId}
        onSelectView={setSelectedViewId}
        onLightboxChange={onLightboxChange}
      />
    </div>
  );
}
