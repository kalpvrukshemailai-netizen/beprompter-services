import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * Builds the 4 selectable gallery views and 5 fullscreen lightbox slides
 * from a ready project's supplied desktop and mobile screenshots.
 */
export function buildProjectGalleryConfig(project) {
  const [shotOne, shotTwo, shotThree, shotFour] = project.screenshots;
  const [mobileOne, mobileTwo] = project.mobile;

  if (project.artwork === 'beprompter') {
    return {
      theme: 'beprompter',
      heading: 'Creator Feed, AI Studio & Mobile Views',
      desktopRatio: '1024 / 634',
      mobileRatio: '494 / 1024',
      views: [
        {
          id: 'desktop',
          number: '01',
          label: 'Creator Feed',
          caption: 'Community discovery hub with BE-Home, BE-You, trending AI prompt tags and creator showcase cards.',
          kind: 'desktop',
          src: shotOne.src,
          alt: 'BEPROMPTER AI desktop creator feed',
          aspectRatio: '1024 / 634',
          lightboxIndex: 0,
        },
        {
          id: 'assistant',
          number: '02',
          label: 'AI Assistant',
          caption: 'Multi-model Fusion assistant workspace with Drive Files, repository context and rapid prompt starters.',
          kind: 'desktop',
          src: shotTwo.src,
          alt: 'BEPROMPTER AI assistant workspace',
          aspectRatio: '1024 / 561',
          lightboxIndex: 1,
        },
        {
          id: 'studio',
          number: '03',
          label: 'Project Brain',
          caption: 'Shared AI Studio workspace uniting Instructions, Prompts, Decisions, Memory, Brand Kit and live Project Health.',
          kind: 'desktop',
          src: shotThree.src,
          alt: 'BEPROMPTER AI Studio Project Brain dashboard',
          aspectRatio: '1024 / 512',
          lightboxIndex: 2,
        },
        {
          id: 'mobile',
          number: '04',
          label: 'Mobile',
          caption: 'Mobile prompt feed and BE-Coin wallet tracking daily limits, weekly caps and per-model AI generation costs.',
          kind: 'mobile',
          items: [
            {
              src: mobileOne.src,
              alt: 'BEPROMPTER AI mobile creator feed screen',
              label: 'Mobile Creator Feed',
              sublabel: 'BE-Home & one-tap prompt remix',
              aspectRatio: '494 / 1024',
              lightboxIndex: 3,
            },
            {
              src: mobileTwo.src,
              alt: 'BEPROMPTER AI mobile BE-Coin wallet screen',
              label: 'BE-Coin Wallet',
              sublabel: 'Balance, limits & AI model costs',
              aspectRatio: '483 / 1024',
              lightboxIndex: 4,
            },
          ],
          lightboxIndex: 3,
        },
      ],
      lightboxSlides: [
        {
          id: 'beprompter-feed',
          viewId: 'desktop',
          title: 'Desktop Creator Feed',
          subtitle: 'BE-Home discovery, trending tags & creator showcase',
          src: shotOne.src,
          alt: 'BEPROMPTER AI creator feed fullscreen preview',
          isMobile: false,
        },
        {
          id: 'beprompter-assistant',
          viewId: 'assistant',
          title: 'BePrompter AI Assistant',
          subtitle: 'Fusion multi-model chat with Drive & repository connectors',
          src: shotTwo.src,
          alt: 'BEPROMPTER AI assistant fullscreen preview',
          isMobile: false,
        },
        {
          id: 'beprompter-studio',
          viewId: 'studio',
          title: 'AI Studio — Project Brain',
          subtitle: 'Persistent memory, brand kit, instructions & project health',
          src: shotThree.src,
          alt: 'BEPROMPTER AI Studio Project Brain fullscreen preview',
          isMobile: false,
        },
        {
          id: 'beprompter-mobile-feed',
          viewId: 'mobile',
          title: 'Mobile Experience — Creator Feed',
          subtitle: 'Discover, engage and remix AI creations on mobile',
          src: mobileOne.src,
          alt: 'BEPROMPTER AI mobile feed fullscreen preview',
          aspectRatio: '494 / 1024',
          isMobile: true,
        },
        {
          id: 'beprompter-mobile-wallet',
          viewId: 'mobile',
          title: 'Mobile Experience — BE-Coin Wallet',
          subtitle: 'Real-time credit telemetry & AI generation cost breakdown',
          src: mobileTwo.src,
          alt: 'BEPROMPTER AI mobile BE-Coin wallet fullscreen preview',
          aspectRatio: '483 / 1024',
          isMobile: true,
        },
      ],
    };
  }

  if (project.artwork === 'advait') {
    return {
      theme: 'advait',
      heading: 'Healing, Treatments & Consultation Views',
      desktopRatio: '1024 / 633',
      mobileRatio: '518 / 1024',
      views: [
        {
          id: 'desktop',
          number: '01',
          label: 'Homepage',
          caption: 'Calm botanical Ayurvedic flagship pairing bilingual Hindi & English care messaging with clinic trust metrics.',
          kind: 'desktop',
          src: shotOne.src,
          alt: 'Advait Clinic desktop homepage hero',
          aspectRatio: '1024 / 633',
          lightboxIndex: 0,
        },
        {
          id: 'treatments',
          number: '02',
          label: 'Treatments',
          caption: 'Structured eight-card therapeutic directory covering Chronic Disease Care, Joint Pain, Panchakarma & Detox.',
          kind: 'desktop',
          src: shotTwo.src,
          alt: 'Advait Clinic comprehensive natural healing treatments grid',
          aspectRatio: '1024 / 576',
          lightboxIndex: 1,
        },
        {
          id: 'consultation',
          number: '03',
          label: 'Consultation',
          caption: 'Split-panel appointment booking combining instant WhatsApp and phone call actions with a structured intake form.',
          kind: 'desktop',
          src: shotThree.src,
          alt: 'Advait Clinic consultation booking experience',
          aspectRatio: '1024 / 633',
          lightboxIndex: 2,
        },
        {
          id: 'mobile',
          number: '04',
          label: 'Mobile',
          caption: 'Accessible mobile experience with bilingual patient testimonials and one-tap WhatsApp consultation.',
          kind: 'mobile',
          items: [
            {
              src: mobileOne.src,
              alt: 'Advait Clinic mobile homepage screen',
              label: 'Mobile Homepage',
              sublabel: 'Holistic care & instant booking',
              aspectRatio: '518 / 1024',
              lightboxIndex: 3,
            },
            {
              src: mobileTwo.src,
              alt: 'Advait Clinic mobile patient experiences screen',
              label: 'Patient Experiences',
              sublabel: 'Bilingual recovery stories',
              aspectRatio: '514 / 1024',
              lightboxIndex: 4,
            },
          ],
          lightboxIndex: 3,
        },
      ],
      lightboxSlides: [
        {
          id: 'advait-home',
          viewId: 'desktop',
          title: 'Desktop Homepage',
          subtitle: 'Advait Clinico — Personalized Ayurvedic & holistic treatments',
          src: shotOne.src,
          alt: 'Advait Clinic desktop homepage fullscreen preview',
          isMobile: false,
        },
        {
          id: 'advait-treatments',
          viewId: 'treatments',
          title: 'Comprehensive Natural Healing',
          subtitle: 'Eight specialized Ayurvedic & clinical care programmes',
          src: shotTwo.src,
          alt: 'Advait Clinic treatments overview fullscreen preview',
          isMobile: false,
        },
        {
          id: 'advait-consultation',
          viewId: 'consultation',
          title: 'Book Your Consultation Today',
          subtitle: 'WhatsApp consultation, direct clinic line & appointment intake',
          src: shotThree.src,
          alt: 'Advait Clinic consultation booking fullscreen preview',
          isMobile: false,
        },
        {
          id: 'advait-mobile-home',
          viewId: 'mobile',
          title: 'Mobile Experience — Homepage',
          subtitle: 'Bilingual care headline & instant WhatsApp consultation',
          src: mobileOne.src,
          alt: 'Advait Clinic mobile homepage fullscreen preview',
          aspectRatio: '518 / 1024',
          isMobile: true,
        },
        {
          id: 'advait-mobile-reviews',
          viewId: 'mobile',
          title: 'Mobile Experience — Patient Stories',
          subtitle: 'Verified bilingual English & Hindi patient testimonials',
          src: mobileTwo.src,
          alt: 'Advait Clinic mobile patient experiences fullscreen preview',
          aspectRatio: '514 / 1024',
          isMobile: true,
        },
      ],
    };
  }

  if (project.artwork === 'aaroh') {
    return {
      theme: 'aaroh',
      heading: 'Milestones, Hardware & Mobile Views',
      desktopRatio: '1024 / 640',
      mobileRatio: '483 / 1024',
      views: [
        {
          id: 'desktop',
          number: '01',
          label: 'Homepage',
          caption: 'Warm family storytelling hero introducing Aaroh One with ultrasonic precision, floor calibration and pan-India delivery.',
          kind: 'desktop',
          src: shotOne.src,
          alt: 'AAROH desktop homepage hero — They grow every day. Make every inch count.',
          aspectRatio: '1024 / 631',
          lightboxIndex: 0,
        },
        {
          id: 'product',
          number: '02',
          label: 'Product Overview',
          caption: 'Hardware product view presenting isometric industrial design, real-time OLED readout and launch pricing.',
          kind: 'desktop',
          src: shotTwo.src,
          alt: 'AAROH One desktop product overview page',
          aspectRatio: '1024 / 634',
          lightboxIndex: 1,
        },
        {
          id: 'explorer',
          number: '03',
          label: 'Hardware Explorer',
          caption: 'Interactive callout explorer highlighting the Type-C Li-Po power core, OLED screen, exploded CAD and acoustic sensors.',
          kind: 'desktop',
          src: shotThree.src,
          alt: 'AAROH One interactive hardware explorer with feature hotspots',
          aspectRatio: '1024 / 632',
          lightboxIndex: 2,
        },
        {
          id: 'mobile',
          number: '04',
          label: 'Mobile',
          caption: 'Thumb-friendly mobile storefront pairing the brand milestone hero with the Aaroh One launch edition purchase card.',
          kind: 'mobile',
          items: [
            {
              src: mobileOne.src,
              alt: 'AAROH mobile homepage screen',
              label: 'Mobile Homepage',
              sublabel: 'Every inch, a new milestone',
              aspectRatio: '483 / 1024',
              lightboxIndex: 3,
            },
            {
              src: mobileTwo.src,
              alt: 'AAROH mobile product purchase card screen',
              label: 'Mobile Product Card',
              sublabel: 'Launch edition & express bag flow',
              aspectRatio: '489 / 1024',
              lightboxIndex: 4,
            },
          ],
          lightboxIndex: 3,
        },
      ],
      lightboxSlides: [
        {
          id: 'aaroh-home',
          viewId: 'desktop',
          title: 'Desktop Homepage',
          subtitle: 'Every inch, a new milestone — Aaroh One brand flagship',
          src: shotOne.src,
          alt: 'AAROH desktop homepage fullscreen preview',
          isMobile: false,
        },
        {
          id: 'aaroh-product',
          viewId: 'product',
          title: 'Aaroh One — Product Overview',
          subtitle: 'Isometric hardware preview, OLED height display & specifications',
          src: shotTwo.src,
          alt: 'AAROH product overview fullscreen preview',
          isMobile: false,
        },
        {
          id: 'aaroh-explorer',
          viewId: 'explorer',
          title: 'Interactive Hardware Explorer',
          subtitle: 'Exploded CAD, acoustic sensors & 500 mAh Type-C core callouts',
          src: shotThree.src,
          alt: 'AAROH interactive hardware explorer fullscreen preview',
          isMobile: false,
        },
        {
          id: 'aaroh-mobile-home',
          viewId: 'mobile',
          title: 'Mobile Experience — Homepage',
          subtitle: 'Responsive milestone hero and product launch entry',
          src: mobileOne.src,
          alt: 'AAROH mobile homepage fullscreen preview',
          aspectRatio: '483 / 1024',
          isMobile: true,
        },
        {
          id: 'aaroh-mobile-product',
          viewId: 'mobile',
          title: 'Mobile Experience — Product Card',
          subtitle: '0.1 cm ultrasonic precision & launch edition checkout',
          src: mobileTwo.src,
          alt: 'AAROH mobile product card fullscreen preview',
          aspectRatio: '489 / 1024',
          isMobile: true,
        },
      ],
    };
  }

  if (project.artwork === 'hsk') {
    return {
      theme: 'hsk',
      heading: 'Architecture, Matrix & Living Views',
      desktopRatio: '1024 / 632',
      mobileRatio: '512 / 1024',
      views: [
        {
          id: 'desktop',
          number: '01',
          label: 'Homepage',
          caption: 'Restrained architectural hero highlighting 8,100 sq. m. residential towers & villas in South-West Ahmedabad.',
          kind: 'desktop',
          src: shotOne.src,
          alt: 'HSK Builder Group desktop homepage hero',
          aspectRatio: '1024 / 632',
          lightboxIndex: 0,
        },
        {
          id: 'matrix',
          number: '02',
          label: 'Comparison Matrix',
          caption: 'Filterable RERA-compliant inventory matrix comparing carpet, built-up and saleable areas across 1 to 4 BHK & villas.',
          kind: 'desktop',
          src: shotTwo.src,
          alt: 'HSK Builders property comparison matrix at a glance',
          aspectRatio: '1024 / 637',
          lightboxIndex: 1,
        },
        {
          id: 'consultation',
          number: '03',
          label: 'Consultation',
          caption: 'Private client advisory & project consultation portal for site viewings, RERA documentation and pricing schedules.',
          kind: 'desktop',
          src: shotThree.src,
          alt: 'HSK Builders private project consultation page',
          aspectRatio: '1024 / 629',
          lightboxIndex: 2,
        },
        {
          id: 'mobile',
          number: '04',
          label: 'Mobile',
          caption: 'Responsive mobile architecture showcase pairing flagship tower views with the interactive Living Index metrics.',
          kind: 'mobile',
          items: [
            {
              src: mobileOne.src,
              alt: 'HSK Builders mobile homepage screen',
              label: 'Mobile Homepage',
              sublabel: 'Four bespoke residences hero',
              aspectRatio: '512 / 1024',
              lightboxIndex: 3,
            },
            {
              src: mobileTwo.src,
              alt: 'HSK Builders mobile living index metrics screen',
              label: 'Living Index',
              sublabel: 'Daylight, airflow & balcony telemetry',
              aspectRatio: '475 / 1024',
              lightboxIndex: 4,
            },
          ],
          lightboxIndex: 3,
        },
      ],
      lightboxSlides: [
        {
          id: 'hsk-home',
          viewId: 'desktop',
          title: 'Desktop Homepage',
          subtitle: 'Restrained architecture — four bespoke residences in Ahmedabad',
          src: shotOne.src,
          alt: 'HSK Builders desktop homepage fullscreen preview',
          isMobile: false,
        },
        {
          id: 'hsk-matrix',
          viewId: 'matrix',
          title: 'Property Comparison Matrix',
          subtitle: 'Gujarat RERA area & base pricing index across typologies',
          src: shotTwo.src,
          alt: 'HSK Builders comparison matrix fullscreen preview',
          isMobile: false,
        },
        {
          id: 'hsk-consultation',
          viewId: 'consultation',
          title: 'Private Project Consultation',
          subtitle: 'Site sales lounge & advisory enquiry experience',
          src: shotThree.src,
          alt: 'HSK Builders consultation page fullscreen preview',
          isMobile: false,
        },
        {
          id: 'hsk-mobile-home',
          viewId: 'mobile',
          title: 'Mobile Experience — Homepage',
          subtitle: 'Responsive residence overview and comparison shortcut',
          src: mobileOne.src,
          alt: 'HSK Builders mobile homepage fullscreen preview',
          aspectRatio: '512 / 1024',
          isMobile: true,
        },
        {
          id: 'hsk-mobile-index',
          viewId: 'mobile',
          title: 'Mobile Experience — Living Index',
          subtitle: 'Elevation zone daylight, cross-breeze & outdoor area metrics',
          src: mobileTwo.src,
          alt: 'HSK Builders mobile living index fullscreen preview',
          aspectRatio: '475 / 1024',
          isMobile: true,
        },
      ],
    };
  }

  if (project.artwork === 'upaway') {
    return {
      theme: 'upaway',
      heading: 'Shop, Product, Contact & Mobile Views',
      desktopRatio: '1024 / 630',
      mobileRatio: '531 / 1024',
      views: [
        {
          id: 'shop',
          number: '01',
          label: 'Shop',
          caption: 'Category-driven balloon catalog featuring Midnight Chrome Series, Classic Ruby Hearts and Luxe Event Bundles.',
          kind: 'desktop',
          src: shotTwo.src,
          alt: 'UP& AWAY Shop balloons catalog page',
          aspectRatio: '1024 / 629',
          lightboxIndex: 1,
        },
        {
          id: 'product',
          number: '02',
          label: 'Product Detail',
          caption: 'Editorial product presentation for the Midnight Chrome Series with reviews, inclusions breakdown and quick add-to-cart.',
          kind: 'desktop',
          src: shotThree.src,
          alt: 'UP& AWAY Midnight Chrome Series product detail page',
          aspectRatio: '1024 / 633',
          lightboxIndex: 2,
        },
        {
          id: 'contact',
          number: '03',
          label: 'Contact',
          caption: 'Warm, structured custom celebration enquiry page pairing a clean note form with sculptural ruby heart balloons.',
          kind: 'desktop',
          src: shotFour.src,
          alt: 'UP& AWAY Let us talk balloons contact page',
          aspectRatio: '1024 / 628',
          lightboxIndex: 3,
        },
        {
          id: 'mobile',
          number: '04',
          label: 'Mobile',
          caption: 'Mobile-first celebration shopping with thumb-ready hero CTAs and full-bleed balloon bouquet photography.',
          kind: 'mobile',
          items: [
            {
              src: mobileOne.src,
              alt: 'UP& AWAY mobile homepage screen',
              label: 'Mobile Homepage',
              sublabel: 'Big feelings, better balloons hero',
              aspectRatio: '531 / 1024',
              lightboxIndex: 4,
            },
            {
              src: mobileTwo.src,
              alt: 'UP& AWAY mobile bouquet catalog screen',
              label: 'Mobile Bouquet Shop',
              sublabel: 'Rose Gold Elegance & Ruby Hearts',
              aspectRatio: '482 / 1024',
              lightboxIndex: 5,
            },
          ],
          lightboxIndex: 4,
        },
      ],
      lightboxSlides: [
        {
          id: 'upaway-home',
          viewId: null,
          title: 'Desktop Homepage',
          subtitle: 'Big feelings. Better balloons — playful luxury flagship hero',
          src: shotOne.src,
          alt: 'UP& AWAY desktop homepage fullscreen preview',
          isMobile: false,
        },
        {
          id: 'upaway-shop',
          viewId: 'shop',
          title: 'Shop Balloons',
          subtitle: 'Category filters, occasion tags and luxury chrome bouquets',
          src: shotTwo.src,
          alt: 'UP& AWAY shop catalog fullscreen preview',
          isMobile: false,
        },
        {
          id: 'upaway-product',
          viewId: 'product',
          title: 'Product Detail — Midnight Chrome Series',
          subtitle: 'Reviews, bouquet inclusions and add-to-cart flow',
          src: shotThree.src,
          alt: 'UP& AWAY product detail fullscreen preview',
          isMobile: false,
        },
        {
          id: 'upaway-contact',
          viewId: 'contact',
          title: 'Contact — Let\'s Talk Balloons',
          subtitle: 'Custom celebration & order enquiry page',
          src: shotFour.src,
          alt: 'UP& AWAY contact page fullscreen preview',
          isMobile: false,
        },
        {
          id: 'upaway-mobile-home',
          viewId: 'mobile',
          title: 'Mobile Experience — Homepage',
          subtitle: 'Responsive flagship hero and occasion navigation',
          src: mobileOne.src,
          alt: 'UP& AWAY mobile homepage fullscreen preview',
          aspectRatio: '531 / 1024',
          isMobile: true,
        },
        {
          id: 'upaway-mobile-shop',
          viewId: 'mobile',
          title: 'Mobile Experience — Shop',
          subtitle: 'Rose Gold Elegance & mobile bouquet browsing',
          src: mobileTwo.src,
          alt: 'UP& AWAY mobile shop fullscreen preview',
          aspectRatio: '482 / 1024',
          isMobile: true,
        },
      ],
    };
  }

  if (project.artwork === 'veer') {
    return {
      theme: 'gold',
      heading: 'Storefront & Collection Views',
      desktopRatio: '1985 / 1243',
      mobileRatio: '714 / 1379',
      views: [
        {
          id: 'desktop',
          number: '01',
          label: 'Desktop Homepage',
          caption: 'Warm editorial jewellery hero showcasing everyday anti-tarnish pieces and direct collection discovery.',
          kind: 'desktop',
          src: shotOne.src,
          alt: 'VEER ELEGANCE desktop homepage hero',
          lightboxIndex: 0,
        },
        {
          id: 'collections',
          number: '02',
          label: 'Collections',
          caption: 'Curated circular category showcase organizing The Signature, Everyday, Glow, Motion, Halo and Rebel lines.',
          kind: 'desktop',
          src: shotTwo.src,
          alt: 'VEER ELEGANCE collections overview page',
          lightboxIndex: 1,
        },
        {
          id: 'product',
          number: '03',
          label: 'Product Detail',
          caption: 'Clean jewellery product detail view with pricing, anti-tarnish assurance and streamlined add-to-bag flow.',
          kind: 'desktop',
          src: shotThree.src,
          alt: 'VEER ELEGANCE product detail page',
          lightboxIndex: 2,
        },
        {
          id: 'mobile',
          number: '04',
          label: 'Mobile Experience',
          caption: 'Thumb-friendly mobile storefront pairing editorial hero imagery with effortless collection browsing.',
          kind: 'mobile',
          items: [
            {
              src: mobileOne.src,
              alt: 'VEER ELEGANCE mobile homepage screen',
              label: 'Mobile Homepage',
              sublabel: 'Editorial hero & collection CTA',
              lightboxIndex: 3,
            },
            {
              src: mobileTwo.src,
              alt: 'VEER ELEGANCE mobile collections screen',
              label: 'Mobile Collections',
              sublabel: 'Category showcase & discovery grid',
              lightboxIndex: 4,
            },
          ],
          lightboxIndex: 3,
        },
      ],
      lightboxSlides: [
        {
          id: 'veer-desktop',
          viewId: 'desktop',
          title: 'Desktop Homepage',
          subtitle: 'Made for Every Day — flagship jewellery storefront hero',
          src: shotOne.src,
          alt: 'VEER ELEGANCE desktop homepage fullscreen preview',
          isMobile: false,
        },
        {
          id: 'veer-collections',
          viewId: 'collections',
          title: 'Collections',
          subtitle: 'Signature & curated jewellery lines',
          src: shotTwo.src,
          alt: 'VEER ELEGANCE collections fullscreen preview',
          isMobile: false,
        },
        {
          id: 'veer-product',
          viewId: 'product',
          title: 'Product Detail',
          subtitle: 'Chain 08 product specification & purchase view',
          src: shotThree.src,
          alt: 'VEER ELEGANCE product detail fullscreen preview',
          isMobile: false,
        },
        {
          id: 'veer-mobile-home',
          viewId: 'mobile',
          title: 'Mobile Experience — Homepage',
          subtitle: 'Responsive mobile hero and shopping entry',
          src: mobileOne.src,
          alt: 'VEER ELEGANCE mobile homepage fullscreen preview',
          isMobile: true,
        },
        {
          id: 'veer-mobile-collections',
          viewId: 'mobile',
          title: 'Mobile Experience — Collections',
          subtitle: 'Mobile collection navigation and product grid',
          src: mobileTwo.src,
          alt: 'VEER ELEGANCE mobile collections fullscreen preview',
          isMobile: true,
        },
      ],
    };
  }

  return {
    theme: 'midnight',
    heading: 'Showroom & Brand Views',
    desktopRatio: '1800 / 1106',
    mobileRatio: '600 / 1168',
    views: [
      {
        id: 'desktop',
        number: '01',
        label: 'Desktop Homepage',
        caption: 'Midnight navy & champagne gold flagship landing experience for rough & polished diamond trading.',
        kind: 'desktop',
        src: shotOne.src,
        alt: 'Kvatam & Co desktop homepage showing Rough & Polished Diamonds hero',
        lightboxIndex: 0,
      },
      {
        id: 'showroom',
        number: '02',
        label: 'Diamond Showroom',
        caption: 'In-showroom 5.03ct Fancy Pink Pear inspection sheet with stone specifications and direct trade consultation.',
        kind: 'desktop',
        src: shotTwo.src,
        alt: 'Kvatam & Co diamond showroom stone inspection detail modal',
        lightboxIndex: 1,
      },
      {
        id: 'founders',
        number: '03',
        label: 'Founders',
        caption: 'Leadership profile presenting Kalpesh Morakhiya and Vidit Morakhiya with warm editorial contrast.',
        kind: 'desktop',
        src: shotThree.src,
        alt: 'Kvatam & Co founders page introducing Kalpesh and Vidit Morakhiya',
        lightboxIndex: 2,
      },
      {
        id: 'mobile',
        number: '04',
        label: 'Mobile Experience',
        caption: 'Responsive smartphone experience preserving the flagship hero and 360° interactive showroom inspection.',
        kind: 'mobile',
        items: [
          {
            src: mobileOne.src,
            alt: 'Kvatam & Co mobile homepage screen',
            label: 'Mobile Homepage',
            sublabel: 'Flagship hero & showroom entry',
            lightboxIndex: 3,
          },
          {
            src: mobileTwo.src,
            alt: 'Kvatam & Co mobile showroom 360 inspection screen',
            label: 'Mobile Showroom',
            sublabel: 'Rough / Polished filter & 360° view',
            lightboxIndex: 4,
          },
        ],
        lightboxIndex: 3,
      },
    ],
    lightboxSlides: [
      {
        id: 'desktop',
        viewId: 'desktop',
        title: 'Desktop Homepage',
        subtitle: 'Flagship midnight navy & champagne gold hero',
        src: shotOne.src,
        alt: 'Kvatam & Co desktop homepage fullscreen preview',
        isMobile: false,
      },
      {
        id: 'showroom',
        viewId: 'showroom',
        title: 'Diamond Showroom',
        subtitle: '5.03ct Pear Diamond specification & inspection modal',
        src: shotTwo.src,
        alt: 'Kvatam & Co diamond showroom inspection fullscreen preview',
        isMobile: false,
      },
      {
        id: 'founders',
        viewId: 'founders',
        title: 'Founders',
        subtitle: 'Kalpesh Morakhiya & Vidit Morakhiya leadership overview',
        src: shotThree.src,
        alt: 'Kvatam & Co founders section fullscreen preview',
        isMobile: false,
      },
      {
        id: 'mobile-home',
        viewId: 'mobile',
        title: 'Mobile Experience — Homepage',
        subtitle: 'Responsive mobile hero and direct showroom access',
        src: mobileOne.src,
        alt: 'Kvatam & Co mobile homepage fullscreen preview',
        isMobile: true,
      },
      {
        id: 'mobile-showroom',
        viewId: 'mobile',
        title: 'Mobile Experience — Showroom',
        subtitle: '360° interactive stone inspection on mobile',
        src: mobileTwo.src,
        alt: 'Kvatam & Co mobile showroom fullscreen preview',
        isMobile: true,
      },
    ],
  };
}

export function DeviceFrame({ src, alt, label, sublabel, aspectRatio, onInspect }) {
  return (
    <figure className="gallery-device-figure">
      <button
        type="button"
        className="gallery-device-frame"
        onClick={onInspect}
        aria-label={`Inspect ${label} fullscreen`}
      >
        <span className="gallery-device-btn btn-vol-up" aria-hidden="true" />
        <span className="gallery-device-btn btn-vol-down" aria-hidden="true" />
        <span className="gallery-device-btn btn-power" aria-hidden="true" />
        <div className="gallery-device-bezel">
          <div className="gallery-device-island" aria-hidden="true">
            <span className="island-speaker" />
            <span className="island-cam" />
          </div>
          <div className="gallery-device-screen" style={{ aspectRatio }}>
            <img src={src} alt={alt} loading="lazy" decoding="async" />
          </div>
          <div className="gallery-device-homebar" aria-hidden="true" />
        </div>
        <span className="gallery-device-zoom-hint">Inspect fullscreen ⤢</span>
      </button>
      <figcaption className="gallery-device-caption">
        <strong>{label}</strong>
        {sublabel && <span>{sublabel}</span>}
      </figcaption>
    </figure>
  );
}

export function LightboxModal({ slides, activeIndex, theme, mobileRatio, onClose, onPrev, onNext, onJump }) {
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const closeButtonRef = useRef(null);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        event.stopPropagation();
        onPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        event.stopPropagation();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [onClose, onPrev, onNext]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event) => {
    const dx = event.changedTouches[0].clientX - touchStartX.current;
    const dy = event.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx) * 0.65) return;
    if (dx < 0) onNext();
    else onPrev();
  };

  return createPortal(
    <div className="bp-portfolio-root" style={{ paddingTop: 0, minHeight: 0, background: 'transparent' }}>
    <div
      className={`gallery-lightbox theme-${theme}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${activeSlide.title} fullscreen preview`}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="gallery-lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <header className="gallery-lightbox-header">
          <div className="gallery-lightbox-meta">
            <span className="gallery-lightbox-counter">
              {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
            <div className="gallery-lightbox-titles">
              <h2>{activeSlide.title}</h2>
              <p>{activeSlide.subtitle}</p>
            </div>
          </div>
          <div className="gallery-lightbox-actions">
            {activeSlide.instagramUrl && (
              <a
                href={activeSlide.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="gallery-lightbox-ig"
                onClick={(e) => e.stopPropagation()}
              >
                {activeSlide.handle} ↗
              </a>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              className="gallery-lightbox-close"
              onClick={onClose}
              aria-label="Close fullscreen gallery"
            >
              <span>ESC</span>
              <b aria-hidden="true">✕</b>
            </button>
          </div>
        </header>

        <div className="gallery-lightbox-stage">
          <button
            type="button"
            className="gallery-lightbox-nav prev"
            onClick={onPrev}
            aria-label="Previous screenshot"
          >
            ←
          </button>

          <div key={activeSlide.id} className={`gallery-lightbox-media ${activeSlide.isMobile ? 'is-mobile' : 'is-desktop'}`}>
            {activeSlide.isMobile ? (
              <div className="gallery-lightbox-phone">
                <div className="gallery-device-island" aria-hidden="true">
                  <span className="island-speaker" />
                  <span className="island-cam" />
                </div>
                <img src={activeSlide.src} alt={activeSlide.alt} style={{ aspectRatio: activeSlide.aspectRatio || mobileRatio }} decoding="async" />
                <div className="gallery-device-homebar" aria-hidden="true" />
              </div>
            ) : (
              <img src={activeSlide.src} alt={activeSlide.alt} decoding="async" />
            )}
          </div>

          <button
            type="button"
            className="gallery-lightbox-nav next"
            onClick={onNext}
            aria-label="Next screenshot"
          >
            →
          </button>
        </div>

        <footer className="gallery-lightbox-footer">
          <div className="gallery-lightbox-mobile-arrows">
            <button type="button" onClick={onPrev} aria-label="Previous screenshot">← Prev</button>
            <button type="button" onClick={onNext} aria-label="Next screenshot">Next →</button>
          </div>
          <div className="gallery-lightbox-dots" role="tablist" aria-label="Gallery slides">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={idx === activeIndex ? 'active' : ''}
                onClick={() => onJump(idx)}
              >
                <span>{String(idx + 1).padStart(2, '0')}</span>
                <small>{slide.title}</small>
              </button>
            ))}
          </div>
        </footer>
      </div>
    </div>
    </div>,
    document.body
  );
}

export function InteractiveGallery({
  project,
  sectionId,
  sectionRef,
  selectedViewId: controlledViewId,
  onSelectView,
  onLightboxChange,
  lightboxRequest,
}) {
  const config = useMemo(() => buildProjectGalleryConfig(project), [project]);
  const [internalViewId, setInternalViewId] = useState(config.views[0].id);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (lightboxRequest && typeof lightboxRequest.index === 'number') {
      setLightboxIndex(lightboxRequest.index);
    }
  }, [lightboxRequest]);

  const selectedViewId = controlledViewId ?? internalViewId;
  const setSelectedView = useCallback((viewId) => {
    if (onSelectView) onSelectView(viewId);
    else setInternalViewId(viewId);
  }, [onSelectView]);

  const selectedView = config.views.find((v) => v.id === selectedViewId) || config.views[0];

  useEffect(() => {
    onLightboxChange?.(lightboxIndex !== null);
    return () => onLightboxChange?.(false);
  }, [lightboxIndex, onLightboxChange]);

  const closeLightbox = useCallback(() => {
    if (lightboxIndex !== null) {
      const activeSlide = config.lightboxSlides[lightboxIndex];
      if (activeSlide?.viewId && config.views.some((v) => v.id === activeSlide.viewId)) {
        setSelectedView(activeSlide.viewId);
      }
    }
    setLightboxIndex(null);
  }, [config.lightboxSlides, config.views, lightboxIndex, setSelectedView]);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? 0 : (curr - 1 + config.lightboxSlides.length) % config.lightboxSlides.length
    );
  }, [config.lightboxSlides.length]);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? 0 : (curr + 1) % config.lightboxSlides.length
    );
  }, [config.lightboxSlides.length]);

  return (
    <>
      <section
        ref={sectionRef}
        id={sectionId}
        className={`interactive-gallery-section theme-${config.theme}`}
        aria-label="Interactive showcase gallery"
      >
        <div className="gallery-section-head">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" /> INTERACTIVE GALLERY
            </div>
            <h2>{config.heading}</h2>
          </div>
          <div className="gallery-view-indicator" aria-live="polite">
            <span>VIEW {selectedView.number} / 04</span>
            <strong>{selectedView.label}</strong>
          </div>
        </div>

        <div className="gallery-tabs" role="tablist" aria-label={`Select ${project.name} view`}>
          {config.views.map((view) => {
            const isSelected = view.id === selectedView.id;
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`gallery-tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => setSelectedView(view.id)}
              >
                <span className="tab-num">{view.number}</span>
                <span className="tab-label">{view.label}</span>
                <span className="tab-dot" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div className="gallery-stage-wrap">
          <div key={selectedView.id} className="gallery-stage" role="tabpanel" aria-label={selectedView.label}>
            {selectedView.kind === 'desktop' ? (
              <button
                type="button"
                className="gallery-preview-btn"
                onClick={() => setLightboxIndex(selectedView.lightboxIndex)}
                aria-label={`Open ${selectedView.label} in fullscreen lightbox`}
              >
                <div className="gallery-preview-topbar" aria-hidden="true">
                  <div className="gallery-frame-chrome"><i /><i /><i /><span>{project.domain}</span></div>
                  <span className="gallery-expand-pill">EXPAND FULLSCREEN ⤢</span>
                </div>
                <div className="gallery-preview-media" style={{ aspectRatio: selectedView.aspectRatio || config.desktopRatio }}>
                  <img src={selectedView.src} alt={selectedView.alt} loading="lazy" decoding="async" />
                </div>
              </button>
            ) : (
              <div className="gallery-mobile-stage">
                <div className="gallery-preview-topbar">
                  <div className="gallery-frame-chrome"><i /><i /><i /><span>{project.domain} · responsive</span></div>
                  <button
                    type="button"
                    className="gallery-expand-pill"
                    onClick={() => setLightboxIndex(selectedView.lightboxIndex)}
                  >
                    INSPECT FULLSCREEN ⤢
                  </button>
                </div>
                <div className="gallery-mobile-grid">
                  {selectedView.items.map((item) => (
                    <DeviceFrame
                      key={item.src}
                      src={item.src}
                      alt={item.alt}
                      label={item.label}
                      sublabel={item.sublabel}
                      aspectRatio={item.aspectRatio || config.mobileRatio}
                      onInspect={() => setLightboxIndex(item.lightboxIndex)}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="gallery-stage-foot">
              <p>{selectedView.caption}</p>
              <button
                type="button"
                className="gallery-lightbox-launch"
                onClick={() => setLightboxIndex(selectedView.lightboxIndex)}
              >
                Open fullscreen <span>⤢</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <LightboxModal
          slides={config.lightboxSlides}
          activeIndex={lightboxIndex}
          theme={config.theme}
          mobileRatio={config.mobileRatio}
          onClose={closeLightbox}
          onPrev={prevLightbox}
          onNext={nextLightbox}
          onJump={setLightboxIndex}
        />
      )}
    </>
  );
}
