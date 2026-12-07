import React, { useState } from 'react';

export function ImageGallery({ accounts = [], onSelectAccount }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div
      className="social-accordion-strip"
      data-no-deck-swipe="true"
      role="group"
      aria-label="Four managed Instagram accounts interactive gallery"
      onMouseLeave={() => setHoveredId(null)}
    >
      {accounts.map((acc) => {
        const isHovered = hoveredId === acc.id;
        return (
          <button
            key={acc.id}
            type="button"
            className={`social-accordion-item ${acc.themeClass} ${isHovered ? 'is-expanded' : ''}`}
            onMouseEnter={() => setHoveredId(acc.id)}
            onFocus={() => setHoveredId(acc.id)}
            onBlur={() => setHoveredId(null)}
            onClick={() => onSelectAccount?.(acc.id)}
            aria-label={`Explore ${acc.name} Instagram profile and grid`}
          >
            <img
              src={acc.gridThumbnail}
              alt={`${acc.name} Instagram content grid`}
              className="social-accordion-img"
              decoding="async"
            />
            <div className="social-accordion-scrim" aria-hidden="true" />
            <div className="social-accordion-bottom">
              <span className="social-accordion-num">{acc.number}</span>
              <strong>{acc.name}</strong>
              <small>{acc.identityLabel}</small>
              <span className="social-accordion-cta">VIEW ACCOUNT →</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
