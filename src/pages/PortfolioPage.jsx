import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import './PortfolioPage.css';

const DEFAULT_PORTFOLIO_DATA = {
  tag: "PROOF OF DOMINANCE",
  headline: "Work That Breaks The Scroll.",
  subheadline:
    "Explore our live campaign ecosystems. Scroll through each brand's growth telemetry on the left while inspecting their actual reels, ad creatives, social grids, and web builds on the right.",
  clients: [
    {
      id: "veloura-skin",
      indexLabel: "01",
      brandName: "Veloura Botanicals",
      industry: "D2C Skincare & Beauty",
      liveUrl: "https://rankvertise.in",
      summary:
        "Scaled monthly D2C revenue through founder-led hook reels, high-converting Meta creative sprints, and a headless storefront overhaul.",
      metrics: [
        { value: "5.4x", label: "Blended ROAS" },
        { value: "4.2M+", label: "Organic Reel Views" },
        { value: "-38%", label: "Customer Acquisition Cost" }
      ],
      deliverables: ["Viral Reels", "Meta Ads", "Shopify Headless", "Brand Grid"],
      assets: [
        {
          id: "vb-1",
          type: "reel",
          title: "3-Sec Hook Reel: Dermatologist Myth-Bust",
          statBadge: "1.8M Views",
          aspectClass: "asset-tall",
          mediaUrl: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=900&auto=format&fit=crop",
          caption: "Shot & edited in-house with retention hooks every 2.5 seconds."
        },
        {
          id: "vb-2",
          type: "post",
          title: "Instagram Carousel: Ingredient Breakdown",
          statBadge: "42K Saves",
          aspectClass: "asset-square",
          mediaUrl: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=900&auto=format&fit=crop",
          caption: "7-slide educational swipe carousel driving 14% profile-to-store click rate."
        },
        {
          id: "vb-3",
          type: "ad",
          title: "Meta Performance Static: Before / After Proof",
          statBadge: "6.1x Ad ROAS",
          aspectClass: "asset-square",
          mediaUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=900&auto=format&fit=crop",
          caption: "Top-spending static winner scaled to ₹1.5L/day spend."
        },
        {
          id: "vb-4",
          type: "web",
          title: "Custom Product Drop Landing Experience",
          statBadge: "0.4s Load • +64% CVR",
          aspectClass: "asset-wide",
          mediaUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
          caption: "Zero-latency mobile-first checkout flow engineered for viral traffic spikes."
        }
      ]
    },
    {
      id: "finpulse-hq",
      indexLabel: "02",
      brandName: "FinPulse Wealth",
      industry: "Fintech & WealthTech",
      liveUrl: "https://rankvertise.in",
      summary:
        "Built an organic search moat and high-trust educational video engine that captured high-intent investors without bloated ad spend.",
      metrics: [
        { value: "+410%", label: "Organic Traffic" },
        { value: "85K+", label: "App Installs" },
        { value: "₹22Cr+", label: "AUM Influenced" }
      ],
      deliverables: ["Programmatic SEO", "YouTube & Reels", "UI/UX Revamp"],
      assets: [
        {
          id: "fp-1",
          type: "web",
          title: "Interactive Wealth Calculator & Web App UI",
          statBadge: "+52% Signups",
          aspectClass: "asset-wide",
          mediaUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
          caption: "Custom dark-mode dashboard and programmatic SEO landing pages."
        },
        {
          id: "fp-2",
          type: "reel",
          title: "60-Sec Tax & SIP Breakdown Series",
          statBadge: "2.4M Views",
          aspectClass: "asset-tall",
          mediaUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=900&auto=format&fit=crop",
          caption: "High-retention motion graphics + creator voiceover series."
        },
        {
          id: "fp-3",
          type: "post",
          title: "LinkedIn & Instagram Market Pulse Cards",
          statBadge: "19K Shares",
          aspectClass: "asset-square",
          mediaUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
          caption: "Daily visual market snapshots building daily brand recall."
        }
      ]
    },
    {
      id: "kanso-roasters",
      indexLabel: "03",
      brandName: "Kanso Artisanal Roasters",
      industry: "Specialty Coffee & Hospitality",
      liveUrl: "https://rankvertise.in",
      summary:
        "Complete brand identity overhaul, packaging direction, local SEO dominance, and viral cafe culture reels across metro outlets.",
      metrics: [
        { value: "3.2x", label: "Store Footfall" },
        { value: "#1 Rank", label: "Local Maps Pack" },
        { value: "1.9M+", label: "Local Reach" }
      ],
      deliverables: ["Brand Identity", "Local SEO", "Cafe Shoots & Reels"],
      assets: [
        {
          id: "kr-1",
          type: "post",
          title: "Packaging & Brand Identity System",
          statBadge: "Full Rebrand",
          aspectClass: "asset-square",
          mediaUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=900&auto=format&fit=crop",
          caption: "Tactile packaging, typography, and signature color architecture."
        },
        {
          id: "kr-2",
          type: "reel",
          title: "ASMR Pour-Over & Store Launch Reel",
          statBadge: "940K Views",
          aspectClass: "asset-tall",
          mediaUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&auto=format&fit=crop",
          caption: "Sensory sound design reel driving weekend queue lines."
        },
        {
          id: "kr-3",
          type: "web",
          title: "Subscription Coffee Club Storefront",
          statBadge: "+48% Repeat Orders",
          aspectClass: "asset-wide",
          mediaUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
          caption: "Frictionless recurring subscription builder with custom roast quiz."
        }
      ]
    }
  ]
};

const ASSET_TYPE_LABELS = {
  reel: "▶ REEL / VIDEO",
  post: "◫ SOCIAL POST",
  ad: "⚡ AD CREATIVE",
  web: "🌐 WEB UI"
};

export default function PortfolioPage() {
  const { getVal } = useData();
  const [activeClientIdx, setActiveClientIdx] = useState(0);
  const [lightboxState, setLightboxState] = useState(null); // { clientIdx, assetIdx }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const rawPortfolio = getVal('portfolio_page_data', DEFAULT_PORTFOLIO_DATA);
  const portfolioData =
    rawPortfolio && Array.isArray(rawPortfolio.clients) && rawPortfolio.clients.length > 0
      ? rawPortfolio
      : DEFAULT_PORTFOLIO_DATA;

  const clients = portfolioData.clients;

  // Scroll spy to highlight active client in quick-jump bar
  useEffect(() => {
    const handleScroll = () => {
      const stages = document.querySelectorAll('.pf-client-stage');
      const triggerY = window.innerHeight * 0.38;
      stages.forEach((stage, idx) => {
        const rect = stage.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          setActiveClientIdx(idx);
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [clients.length]);

  const scrollToClient = (idx) => {
    const el = document.getElementById(`pf-stage-${idx}`);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxState) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxState(null);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const stepLightbox = (dir) => {
    if (!lightboxState) return;
    const currentAssets = clients[lightboxState.clientIdx]?.assets || [];
    if (!currentAssets.length) return;
    const nextIdx = (lightboxState.assetIdx + dir + currentAssets.length) % currentAssets.length;
    setLightboxState({ ...lightboxState, assetIdx: nextIdx });
  };

  const activeLightboxClient = lightboxState ? clients[lightboxState.clientIdx] : null;
  const activeLightboxAsset =
    activeLightboxClient && activeLightboxClient.assets
      ? activeLightboxClient.assets[lightboxState.assetIdx]
      : null;

  return (
    <motion.div
      className="pf-page-master"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
    >
      {/* HERO HEADER */}
      <section className="pf-hero-section">
        <div className="pf-hero-glow" />
        <div className="pf-hero-inner">
          <span className="pf-gold-tag">{portfolioData.tag}</span>
          <h1 className="pf-main-title">{portfolioData.headline}</h1>
          <p className="pf-sub-desc">{portfolioData.subheadline}</p>

          {/* QUICK BRAND JUMP BAR */}
          <div className="pf-brand-jump-bar">
            {clients.map((client, idx) => (
              <button
                key={client.id || idx}
                type="button"
                className={`pf-jump-pill ${activeClientIdx === idx ? 'is-active' : ''}`}
                onClick={() => scrollToClient(idx)}
              >
                <span className="pf-jump-num">{client.indexLabel || `0${idx + 1}`}</span>
                <span>{client.brandName}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* STICKY SPLIT-STAGE CLIENT SHOWCASES */}
      <section className="pf-showcases-wrapper">
        {clients.map((client, cIdx) => (
          <div
            key={client.id || cIdx}
            id={`pf-stage-${cIdx}`}
            className="pf-client-stage"
          >
            {/* LEFT SIDE: STICKY BRAND & GROWTH STATS */}
            <div className="pf-left-sticky-col">
              <div className="pf-sticky-card">
                <div className="pf-brand-meta-top">
                  <span className="pf-stage-counter">
                    {client.indexLabel || `0${cIdx + 1}`} / 0{clients.length}
                  </span>
                  <span className="pf-industry-pill">{client.industry}</span>
                </div>

                <h2 className="pf-brand-title">{client.brandName}</h2>
                <p className="pf-brand-summary">{client.summary}</p>

                {/* GROWTH METRICS */}
                <div className="pf-metrics-grid">
                  {(client.metrics || []).map((m, mIdx) => (
                    <div key={mIdx} className="pf-metric-box">
                      <span className="pf-metric-value">{m.value}</span>
                      <span className="pf-metric-label">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* DELIVERABLE TAGS */}
                <div className="pf-deliverables-row">
                  {(client.deliverables || []).map((tag, tIdx) => (
                    <span key={tIdx} className="pf-deliverable-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                {client.liveUrl && (
                  <a
                    href={client.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pf-live-link-btn"
                  >
                    Inspect Live Project ↗
                  </a>
                )}
              </div>
            </div>

            {/* RIGHT SIDE: CREATIVE ASSETS BENTO STREAM */}
            <div className="pf-right-assets-col">
              <div className="pf-assets-bento-grid">
                {(client.assets || []).map((asset, aIdx) => (
                  <div
                    key={asset.id || aIdx}
                    className={`pf-asset-card ${asset.aspectClass || 'asset-square'}`}
                    onClick={() => setLightboxState({ clientIdx: cIdx, assetIdx: aIdx })}
                  >
                    <div className="pf-asset-media-wrap">
                      <img
                        src={asset.mediaUrl}
                        alt={asset.title}
                        className="pf-asset-img"
                        loading="lazy"
                      />
                      <div className="pf-asset-overlay-gradient" />

                      {/* TOP BADGES */}
                      <div className="pf-asset-top-badges">
                        <span className="pf-type-badge">
                          {ASSET_TYPE_LABELS[asset.type] || '✦ ASSET'}
                        </span>
                        {asset.statBadge && (
                          <span className="pf-stat-badge">{asset.statBadge}</span>
                        )}
                      </div>

                      {/* REEL PLAY INDICATOR */}
                      {asset.type === 'reel' && (
                        <div className="pf-reel-play-orb">▶</div>
                      )}

                      {/* BOTTOM CAPTION */}
                      <div className="pf-asset-bottom-info">
                        <h3 className="pf-asset-title">{asset.title}</h3>
                        <span className="pf-expand-hint">Click to inspect ⤢</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* BOTTOM CONVERSION CTA */}
      <section className="pf-bottom-cta-section">
        <div className="pf-bottom-cta-card">
          <span className="pf-gold-tag">READY TO BE OUR NEXT CASE STUDY?</span>
          <h2>Let’s Engineer Your Growth Engine.</h2>
          <p>
            Book a free 1-on-1 growth audit and get a custom content, paid media, and SEO roadmap tailored to your brand.
          </p>
          <div className="pf-cta-actions">
            <Link to="/contact" className="pf-cta-primary">
              Get Your Free Growth Audit ➔
            </Link>
            <Link to="/pricing" className="pf-cta-secondary">
              View Packages
            </Link>
          </div>
        </div>
      </section>

      {/* FULL-SCREEN ASSET INSPECTOR LIGHTBOX */}
      {activeLightboxAsset && (
        <div className="pf-lightbox-backdrop" onClick={() => setLightboxState(null)}>
          <div className="pf-lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pf-lightbox-close"
              onClick={() => setLightboxState(null)}
              aria-label="Close preview"
            >
              ✕
            </button>

            <div className="pf-lightbox-media-pane">
              <img
                src={activeLightboxAsset.mediaUrl}
                alt={activeLightboxAsset.title}
                className="pf-lightbox-img"
              />
              {activeLightboxClient.assets.length > 1 && (
                <>
                  <button
                    type="button"
                    className="pf-lightbox-nav prev"
                    onClick={() => stepLightbox(-1)}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="pf-lightbox-nav next"
                    onClick={() => stepLightbox(1)}
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            <div className="pf-lightbox-details-pane">
              <span className="pf-gold-tag">
                {activeLightboxClient.brandName} • {ASSET_TYPE_LABELS[activeLightboxAsset.type] || 'ASSET'}
              </span>
              <h3>{activeLightboxAsset.title}</h3>
              {activeLightboxAsset.statBadge && (
                <div className="pf-lightbox-stat-pill">{activeLightboxAsset.statBadge}</div>
              )}
              <p>{activeLightboxAsset.caption}</p>

              <div className="pf-lightbox-footer-meta">
                <span>
                  Asset {lightboxState.assetIdx + 1} of {activeLightboxClient.assets.length}
                </span>
                {activeLightboxClient.liveUrl && (
                  <a
                    href={activeLightboxClient.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pf-live-link-btn"
                  >
                    Visit Brand ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}