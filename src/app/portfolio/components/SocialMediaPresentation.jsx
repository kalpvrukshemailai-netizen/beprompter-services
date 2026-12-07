import React, { useCallback, useMemo, useRef, useState } from 'react';
import { DeviceFrame, LightboxModal } from './InteractiveGallery.jsx';
import { ImageGallery } from './ui/image-gallery.jsx';

function BrandSelectorIcon({ id }) {
  if (id === 'veer-elegance') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l2.2 5.4L19.5 10l-5.3 1.6L12 17l-2.2-5.4L4.5 10l5.3-1.6L12 3z" />
        <path d="M5 19h14" />
      </svg>
    );
  }
  if (id === 'veer-arts') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 18h18l-1.5-9-4.5 3.5L12 6l-3 6.5L4.5 9 3 18z" />
        <path d="M5 21h14" />
      </svg>
    );
  }
  if (id === 'maruti-super-store') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 8h12l-1 12H7L6 8z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 4h12l4 5-10 12L2 9l4-5z" />
      <path d="M2 9h20" />
    </svg>
  );
}

export function SocialMediaHeroArtwork({ project, compact = false, priority = false, onSelectAccount }) {
  const accounts = project.accounts || [];

  if (compact) {
    return (
      <div className="social-artwork compact">
        <div className="social-stage-gridlines" aria-hidden="true" />
        <div className="social-compact-grid">
          {accounts.map((acc) => (
            <div key={acc.id} className={`social-mini-card ${acc.themeClass}`}>
              <div className="social-mini-head">
                <span className="social-mini-num">{acc.number}</span>
                <span className="social-mini-handle">{acc.handle}</span>
              </div>
              <div className="social-mini-thumb">
                <img src={acc.gridThumbnail} alt={`${acc.name} Instagram content grid`} loading={priority ? 'eager' : 'lazy'} decoding="async" />
              </div>
              <div className="social-mini-title">{acc.name}</div>
            </div>
          ))}
        </div>
        <div className="social-stamp">
          <span>04 BRANDS</span>
          <i />
          <span>CONTENT &amp; DIRECTION</span>
          <b>INSTAGRAM</b>
        </div>
      </div>
    );
  }

  return (
    <div className="social-artwork social-hero-stage">
      <div className="social-stage-gridlines" aria-hidden="true" />
      <ImageGallery
        accounts={accounts}
        onSelectAccount={onSelectAccount}
      />
      <div className="social-art-caption">Four brands, four identities — hover to expand, click to explore</div>
    </div>
  );
}

export function SocialMediaPresentation({ project, onLightboxChange, renderHeroLeft }) {
  const accounts = project.accounts || [];
  const [activeId, setActiveId] = useState(accounts[0]?.id || 'veer-elegance');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const accountsRef = useRef(null);

  const activeIndex = Math.max(0, accounts.findIndex((acc) => acc.id === activeId));
  const activeAccount = accounts[activeIndex] || accounts[0];

  // Build ordered 7-slide gallery preserving the exact user-supplied order
  const allSlides = useMemo(() => {
    return accounts.flatMap((acc) =>
      acc.captures.map((cap) => ({
        id: cap.id,
        accountId: acc.id,
        title: cap.title,
        subtitle: cap.subtitle,
        src: cap.src,
        alt: cap.alt,
        aspectRatio: cap.aspectRatio,
        isMobile: true,
        instagramUrl: acc.instagramUrl,
        handle: acc.handle,
      }))
    );
  }, [accounts]);

  const openLightbox = useCallback((idx) => {
    setLightboxIndex(idx);
    onLightboxChange?.(true);
  }, [onLightboxChange]);

  const closeLightbox = useCallback(() => {
    if (lightboxIndex !== null) {
      const activeSlide = allSlides[lightboxIndex];
      if (activeSlide?.accountId) setActiveId(activeSlide.accountId);
    }
    setLightboxIndex(null);
    onLightboxChange?.(false);
  }, [allSlides, lightboxIndex, onLightboxChange]);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((curr) => (curr === null ? 0 : (curr - 1 + allSlides.length) % allSlides.length));
  }, [allSlides.length]);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((curr) => (curr === null ? 0 : (curr + 1) % allSlides.length));
  }, [allSlides.length]);

  const handleSelectFromHero = useCallback((accountId) => {
    setActiveId(accountId);
    accountsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="social-presentation">
      <section className="project-stage has-real-shots social-stage">
        {renderHeroLeft({
          onExploreAccounts: () => accountsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
        })}
        <div className="project-visual">
          <SocialMediaHeroArtwork project={project} onSelectAccount={handleSelectFromHero} />
        </div>
      </section>

      <section
        ref={accountsRef}
        id="social-accounts"
        className={`social-accounts-section social-selector-section ${activeAccount.themeClass}`}
        aria-label="Interactive Instagram account selector"
      >
        <div className="social-selector-header">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> INTERACTIVE ACCOUNT SELECTOR · {activeAccount.number} / 04
          </div>
          <h2>Four Brands, Four Identities</h2>
          <p>Select any account strip to explore its Instagram profile, content grid &amp; brand direction.</p>
        </div>

        <div className="social-selector-stage" role="tablist" aria-label="Managed Instagram accounts">
          {accounts.map((acc) => {
            const isActive = acc.id === activeAccount.id;
            return (
              <div
                key={acc.id}
                role="tab"
                tabIndex={isActive ? 0 : 0}
                aria-selected={isActive}
                aria-label={`${acc.name} (${acc.handle})`}
                className={`social-selector-option ${acc.themeClass} ${isActive ? 'is-active' : 'is-collapsed'}`}
                onClick={() => {
                  if (!isActive) setActiveId(acc.id);
                }}
                onKeyDown={(event) => {
                  if (!isActive && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();
                    setActiveId(acc.id);
                  }
                }}
              >
                <img
                  src={acc.gridThumbnail}
                  alt=""
                  aria-hidden="true"
                  className="social-selector-bg"
                  loading="lazy"
                  decoding="async"
                />
                <div className="social-selector-overlay" aria-hidden="true" />

                {isActive ? (
                  <div className="social-selector-expanded">
                    <div className="social-selector-copy">
                      <div className="social-brand-badges">
                        <span className="social-copy-icon" aria-hidden="true">
                          <BrandSelectorIcon id={acc.id} />
                        </span>
                        <span className="social-badge-num">{acc.number} / 04</span>
                        <span className="social-badge-cat">{acc.category}</span>
                        <span className="social-badge-handle">{acc.handle}</span>
                      </div>
                      <h3>{acc.name}</h3>
                      <p className="social-selector-summary">{acc.summary}</p>

                      <div className="social-selector-highlights">
                        {acc.highlights.map((item, idx) => (
                          <div key={item.title} className="social-selector-highlight">
                            <span>0{idx + 1}</span>
                            <div>
                              <strong>{item.title}</strong>
                              <small>{item.detail}</small>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="social-brand-ctas">
                        <a
                          className="social-ig-button"
                          href={acc.instagramUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Visit Instagram Profile <span>↗</span>
                        </a>
                        <button
                          type="button"
                          className="social-lightbox-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            openLightbox(acc.captures[0].slideIndex);
                          }}
                        >
                          Fullscreen Viewer <span>⤢</span>
                        </button>
                      </div>
                    </div>

                    <div className={`social-selector-phones ${acc.captures.length === 1 ? 'is-single' : ''}`} data-no-deck-swipe="true">
                      {acc.captures.map((cap) => (
                        <DeviceFrame
                          key={cap.id}
                          src={cap.src}
                          alt={cap.alt}
                          label={cap.kind}
                          sublabel={acc.handle}
                          aspectRatio={cap.aspectRatio}
                          onInspect={() => openLightbox(cap.slideIndex)}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="social-selector-label">
                    <div className="social-selector-icon">
                      <BrandSelectorIcon id={acc.id} />
                    </div>
                    <div className="social-selector-label-text">
                      <strong>{acc.name}</strong>
                      <span>{acc.handle} · {acc.identityLabel}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {lightboxIndex !== null && (
        <LightboxModal
          slides={allSlides}
          activeIndex={lightboxIndex}
          theme={
            activeAccount.id === 'veer-elegance'
              ? 'gold'
              : activeAccount.id === 'kvatam-co'
              ? 'midnight'
              : activeAccount.id === 'maruti-super-store'
              ? 'social-maruti'
              : 'social-arts'
          }
          mobileRatio="483 / 1024"
          onClose={closeLightbox}
          onPrev={prevLightbox}
          onNext={nextLightbox}
          onJump={setLightboxIndex}
        />
      )}
    </div>
  );
}
