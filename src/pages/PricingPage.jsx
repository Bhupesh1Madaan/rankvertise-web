import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import './PricingPage.css';

const DEFAULT_PRICING_DATA = {
  tag: "TRANSPARENT INVESTMENT",
  headline: "Built for Compounding Growth.",
  subheadline:
    "Choose a growth horizon that matches your ambition. Every tier combines creative velocity, paid acquisition, and search dominance under one dedicated team.",
  plans: [
    {
      id: "3-months",
      duration: "3 MONTHS",
      name: "Growth Launchpad",
      price: "₹32,000",
      billingNote: "per month • billed quarterly",
      badge: "",
      highlighted: false,
      summary: "Ideal for brands establishing a sharp digital footprint and testing high-converting acquisition channels.",
      features: [
        "Complete Brand & Competitor Audit",
        "Social Media Management (12 Posts + 8 Reels / mo)",
        "Foundational Technical & On-Page SEO",
        "Meta Ads Campaign Setup & Management",
        "High-Converting Landing Page / Website Optimization",
        "Bi-Weekly Performance & ROI Reports"
      ],
      ctaText: "Start 3-Month Sprint ➔",
      ctaLink: "/contact"
    },
    {
      id: "6-months",
      duration: "6 MONTHS",
      name: "Scale Engine",
      price: "₹38,000",
      billingNote: "per month • billed half-yearly",
      badge: "MOST POPULAR",
      highlighted: true,
      summary: "Our flagship full-funnel growth engine engineered to scale organic authority, viral reach, and profitable ROAS.",
      features: [
        "Everything in Growth Launchpad",
        "Aggressive Social & Content (20 Posts + 15 Reels / mo)",
        "Full-Stack SEO + High-Authority Backlink Building",
        "Full-Funnel Meta & Google Ads Scaling",
        "Custom Website / E-Commerce UI & Speed Revamp",
        "Dedicated Growth Strategist & Weekly Syncs"
      ],
      ctaText: "Lock 6-Month Scale ➔",
      ctaLink: "/contact"
    },
    {
      id: "1-year",
      duration: "1 YEAR",
      name: "Market Dominance",
      price: "₹45,000",
      billingNote: "per month • billed annually",
      badge: "BEST VALUE",
      highlighted: false,
      summary: "End-to-end digital takeover for ambitious brands looking to own their category across search, social, and web.",
      features: [
        "Everything in Scale Engine",
        "Omnichannel Content Studio (Daily Posts + 25 Reels / mo)",
        "Programmatic SEO & Category Keyword Dominance",
        "Multi-Channel Paid Media (Meta, Google & YouTube)",
        "Complete Custom Web Architecture + Ongoing Dev Support",
        "Priority 24/7 Pod Access & Quarterly Brand Shoots"
      ],
      ctaText: "Claim Annual Partnership ➔",
      ctaLink: "/contact"
    }
  ]
};

export default function PricingPage() {
  const { getVal } = useData();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const rawPricing = getVal('pricing_page_data', DEFAULT_PRICING_DATA);
  const pricingData =
    rawPricing && Array.isArray(rawPricing.plans) && rawPricing.plans.length > 0
      ? rawPricing
      : DEFAULT_PRICING_DATA;

  return (
    <motion.div
      className="pricing-page-master"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
    >
      {/* HERO HEADER */}
      <section className="pricing-hero-section">
        <div className="pricing-hero-glow" />
        <div className="pricing-hero-inner">
          <span className="pricing-gold-tag">{pricingData.tag}</span>
          <h1 className="pricing-main-title">{pricingData.headline}</h1>
          <p className="pricing-sub-desc">{pricingData.subheadline}</p>
        </div>
      </section>

      {/* 3 PRICING PACKAGES GRID */}
      <section className="pricing-cards-section">
        <div className="pricing-grid-container">
          {pricingData.plans.map((plan, index) => (
            <div
              key={plan.id || index}
              className={`pricing-tier-card ${plan.highlighted ? 'is-featured' : ''}`}
            >
              {plan.badge && <span className="pricing-top-badge">{plan.badge}</span>}

              <div className="pricing-card-head">
                <span className="pricing-duration-pill">{plan.duration}</span>
                <h2 className="pricing-plan-name">{plan.name}</h2>
                <div className="pricing-amount-row">
                  <span className="pricing-price-val">{plan.price}</span>
                  <span className="pricing-billing-note">{plan.billingNote}</span>
                </div>
                <p className="pricing-plan-summary">{plan.summary}</p>
              </div>

              <div className="pricing-divider" />

              <ul className="pricing-features-list">
                {(plan.features || []).map((feat, fIdx) => (
                  <li key={fIdx} className="pricing-feature-item">
                    <span className="pricing-check-icon">✦</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pricing-card-footer">
                <Link
                  to={plan.ctaLink || '/contact'}
                  className={`pricing-cta-btn ${plan.highlighted ? 'btn-gold' : 'btn-burgundy'}`}
                >
                  {plan.ctaText || 'Get Started ➔'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}