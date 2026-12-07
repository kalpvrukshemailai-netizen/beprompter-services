import React, { useCallback, useRef, useState } from 'react';
import { InteractiveGallery } from './InteractiveGallery.jsx';

export function BeprompterHeroArtwork({ project, compact = false, priority = false, onOpenLightbox, onSelectView }) {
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

  const [feedDesktop, assistantDesktop, studioDesktop] = project.screenshots;

  if (compact) {
    return (
      <div className="beprompter-artwork compact">
        <div className="beprompter-grid" aria-hidden="true" />
        <svg className="beprompter-neural-svg" viewBox="0 0 400 260" aria-hidden="true">
          <path d="M22 44 L120 82 L265 40 L372 110" />
          <path d="M40 218 L175 182 L310 226" />
          <circle cx="120" cy="82" r="3" />
          <circle cx="265" cy="40" r="3" />
          <circle cx="175" cy="182" r="3" />
        </svg>

        <div className="beprompter-hero-shot">
          <div className="beprompter-frame-chrome" aria-hidden="true"><i /><i /><i /></div>
          <img
            src={feedDesktop.src}
            alt="BEPROMPTER AI creator feed and prompt discovery"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="beprompter-assistant-shot">
          <img
            src={assistantDesktop.src}
            alt="BEPROMPTER AI Fusion assistant workspace"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="beprompter-studio-shot">
          <img
            src={studioDesktop.src}
            alt="BEPROMPTER AI Studio Project Brain"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="beprompter-stamp">
          <span>BE-AI</span>
          <i />
          <span>FUSION STUDIO</span>
          <b>PLATFORM</b>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="beprompter-artwork beprompter-hero-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--px': pointer.x.toFixed(3), '--py': pointer.y.toFixed(3) }}
    >
      <div className="beprompter-grid" aria-hidden="true" />
      <svg className="beprompter-neural-svg" viewBox="0 0 800 560" aria-hidden="true">
        <path d="M42 90 L240 165 L535 76 L755 215" />
        <path d="M72 470 L345 385 L625 480 L768 380" />
        <circle cx="240" cy="165" r="4.5" />
        <circle cx="535" cy="76" r="4.5" />
        <circle cx="345" cy="385" r="4.5" />
        <circle cx="625" cy="480" r="4.5" />
      </svg>
      <span className="beprompter-node-tag" aria-hidden="true">FUSION · PROJECT BRAIN · BE-COIN</span>

      <button
        type="button"
        className="beprompter-hero-shot beprompter-hero-interactive"
        onClick={() => onOpenLightbox?.(0)}
        aria-label="Inspect BEPROMPTER AI Creator Feed fullscreen"
      >
        <div className="beprompter-frame-chrome" aria-hidden="true">
          <i /><i /><i />
          <span>beprompter.in</span>
        </div>
        <img
          src={feedDesktop.src}
          alt="BEPROMPTER AI desktop creator feed"
          decoding="async"
        />
        <span className="beprompter-shot-tag">01 · CREATOR FEED — INSPECT FULLSCREEN ⤢</span>
      </button>

      <div className="hero-secondary-rail" data-no-deck-swipe="true">
        <button
          type="button"
          className="beprompter-assistant-shot beprompter-hero-interactive"
          onClick={() => onSelectView?.('assistant')}
          aria-label="Jump to AI Assistant view in gallery"
        >
          <img
            src={assistantDesktop.src}
            alt="BEPROMPTER AI Fusion assistant workspace"
            decoding="async"
          />
          <span className="beprompter-shot-tag">02 · AI ASSISTANT</span>
        </button>

        <button
          type="button"
          className="beprompter-studio-shot beprompter-hero-interactive"
          onClick={() => onSelectView?.('studio')}
          aria-label="Jump to Project Brain view in gallery"
        >
          <img
            src={studioDesktop.src}
            alt="BEPROMPTER AI Studio Project Brain"
            decoding="async"
          />
          <span className="beprompter-shot-tag">03 · PROJECT BRAIN</span>
        </button>
      </div>

      <div className="beprompter-stamp">
        <span>BE-AI</span>
        <i />
        <span>FUSION STUDIO</span>
        <b>PLATFORM</b>
      </div>
      <div className="beprompter-art-caption">Multi-model AI studio, persistent memory &amp; creator network</div>
    </div>
  );
}

export function BeprompterPresentation({ project, onLightboxChange, renderHeroLeft }) {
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
    <div className="beprompter-presentation">
      <section className="project-stage has-real-shots beprompter-stage">
        {renderHeroLeft()}
        <div className="project-visual">
          <BeprompterHeroArtwork
            project={project}
            onOpenLightbox={handleOpenLightbox}
            onSelectView={handleSelectFromHero}
          />
        </div>
      </section>

      <InteractiveGallery
        project={project}
        sectionId="beprompter-gallery"
        sectionRef={galleryRef}
        selectedViewId={selectedViewId}
        onSelectView={setSelectedViewId}
        onLightboxChange={onLightboxChange}
        lightboxRequest={lightboxRequest}
      />
    </div>
  );
}
