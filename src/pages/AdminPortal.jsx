import React, { useState, useEffect } from 'react';
import { useData, GOOGLE_SHEET_API_URL } from '../context/DataContext';
import './AdminPortal.css';

// Cloudinary config via Vite environment variables with graceful fallback
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "YOUR_CLOUDINARY_CLOUD_NAME";
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "YOUR_UNSIGNED_PRESET";

// SHA-256 hash of "rank2026"
const DEFAULT_PIN_HASH = "8b51d8b6ec42da6bf807bbf9e472659e3ddcbf0a9fa93e9ad549cc44f8087968";
const EXPECTED_PIN_HASH = import.meta.env.VITE_ADMIN_PIN_HASH || DEFAULT_PIN_HASH;

async function hashInput(text) {
  const msgUint8 = new TextEncoder().encode(text.trim());
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export default function AdminPortal() {
  const { data, refreshData } = useData();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('scrollstack');
  const [savingKey, setSavingKey] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  // ── 1. HOME: SCROLL STACK STATE ──
  const [scrollStackCards, setScrollStackCards] = useState([
    { title: "01 / BRAND IDENTITY", desc: "Logo. Voice. Vibe. All dialed in. Whether you're starting out or starting over, we'll design a brand that actually speaks." },
    { title: "02 / SOCIAL MEDIA & CONTENT", desc: "We don't just manage. We create. Our content strategies are scroll-stopping, algorithm-busting, and extremely double-tap worthy." },
    { title: "03 / DIGITAL MARKETING THAT CLICKS", desc: "Your goals + our data-backed brains = ROI that actually means something. From SEO to paid ads, we speak digital fluently." },
    { title: "04 / WEB EXPERIENCES", desc: "Websites that look hot and load fast. From portfolios to e-commerce, we turn code into conversion." },
    { title: "05 / CREATIVE PRODUCTION", desc: "Ideas are cute. Execution is everything. From aesthetic to impact, we concept, shoot, and produce brand content that doesn't just sit pretty, it performs." }
  ]);

  // ── 2. HOME: MAGIC BENTO STATE ──
  const [bentoCards, setBentoCards] = useState([
    { color: '#2a0b10', title: '10+ Years', description: 'Relentless dominance in the digital industry space.', label: 'EXPERIENCE', sizeClass: 'bento-large' },
    { color: '#1a0508', title: '100+ Brands', description: 'Satisfied global clients who scaled their presence with us.', label: 'TRUSTED BY', sizeClass: 'bento-small' },
    { color: '#1a0508', title: '20+ Master Campaigns', description: 'High-velocity creative concepts engineered for viral impact.', label: 'DELIVERED', sizeClass: 'bento-small' },
    { color: '#3d0f16', title: '3 Countries', description: 'Cross-border operations syncing internet trends globally.', label: 'MARKET REACH', sizeClass: 'bento-medium' }
  ]);

  // ── 3. HOME: CIRCULAR GALLERY STATE ──
  const [galleryItems, setGalleryItems] = useState([
    { image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600', text: 'ALGORITHM BUSTING' },
    { image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600', text: 'VIRAL REELS FORMAT' },
    { image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=600', text: 'SCROLL STOPPING CONTENT' },
    { image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600', text: 'CULTURAL ICON STRATEGY' }
  ]);

  // ── 4. HOME: CLIENT ORBIT STATE ──
  const [orbitClients, setOrbitClients] = useState([
    { logo: "https://static.wixstatic.com/media/4fce5e_f579dec309b24713bbbacae25da05c5c~mv2.png", url: "https://rankvertise.in" },
    { logo: "https://static.wixstatic.com/media/4fce5e_3a747d46d465459cb71669eb0a5e7a10~mv2.png", url: "https://rankvertise.in" },
    { logo: "https://static.wixstatic.com/media/4fce5e_23443126bf6443f0b7e88ffc57d846be~mv2.png", url: "https://rankvertise.in" },
    { logo: "https://static.wixstatic.com/media/4fce5e_4dfc40799fb242479d108fa60e46653c~mv2.png", url: "https://rankvertise.in" },
    { logo: "https://static.wixstatic.com/media/4fce5e_40e22c72ffb9402e9c8ee15d632cf7e2~mv2.png", url: "https://rankvertise.in" }
  ]);

  // ── 5. ABOUT US STATE (ALL 6 SECTIONS) ──
  const [aboutData, setAboutData] = useState({
    tag: "Rankvertise Operations",
    rotatingTexts: ["Disrupt Markets.", "Scale Platforms.", "Override Algorithms.", "Capture Intent."],
    manifestoDesc: "Traditional advertising frameworks are fundamentally lazy. They optimize for vanity metrics while capital evaporates. Rankvertise builds composable technology layers to acquire permanent attention models. Scroll to inspect our internal architecture benchmarks.",
    s2Subtag: "System Telemetry // 02",
    s2Heading: "Velocity Operations Architecture",
    s2Lead: "We replace human processing delay fields with high-performance automated ingestion components.",
    s2Counter1Val: "+310%",
    s2Counter1Text: "Average organic domain footprint authority growth acceleration across clients.",
    s2Counter2Val: "-42%",
    s2Counter2Text: "Latent bounce velocity drops tracking micro-frontend structural refactors.",
    s2Image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    s3Heading: "The Cross-Functional Growth Core",
    s3Desc: "We don't assign isolated freelancers or leave your scaling assets unsupervised. Rankvertise deploys a dedicated structural unit mapping directly to your brand ecosystems,ensuring end-to-end integration across every protocol.",
    pillars: [
      { code: "// SYSTEM ENGINEERS", title: "Infrastructure Specialists", desc: "Handling micro-frontend architectural speeds, Core Web Vitals structural loops, and absolute zero latent processing pipeline optimization." },
      { code: "// DATA ARCHITECTS", title: "Algorithmic Engineers", desc: "Deconstructed tracking matrices manipulating intent keywords, semantic graph matching, and indexing overrides for permanent organic gravity." },
      { code: "// OPERATIONS CORES", title: "Dedicated Account Custodians", desc: "Your centralized interface node. Synchronizing telemetry updates, asset delivery layers, and absolute high-fidelity priority project management." }
    ],
    priorityBannerHero: "\"Your scaling vectors aren't passed down a generic assembly line. You are the absolute engineering priority.\"",
    priorityBannerSub: "From continuous optimization loops to enterprise-wide infrastructure deployment, your assets are managed by a cohesive, dedicated operational core built to protect and compound your growth.",
    s4Heading: "Visualizing Disruption Trajectories",
    s4Desc: "Raw mathematical projections and operational scaling curves outperforming legacy marketing indices. We optimize vectors in real-time.",
    metric1Val: "94.2%",
    metric1Title: "Algorithmic Retain Efficiency",
    metric1Desc: "Continuous indexing structures anchoring nodes against core update fluctuations.",
    metric2Val: "0.18s",
    metric2Title: "Edge Content Delivery Max Latency",
    metric2Desc: "Global edge caching overrides bypassing traditional proxy rendering bottlenecks.",
    s5Heading: "Genesis to Market Dominance",
    s5Desc: "How we evolved from an automated micro-script experiment into a multi-vertical strategic enterprise engine.",
    timeline: [
      { dateTag: "Phase Alpha // 2023", title: "The Core Script Sandbox", desc: "Deconstructed conventional scraper pipelines to engineer an automated micro-script infrastructure that autonomously indexed and matched complex user search patterns." },
      { dateTag: "Scale Engine // 2024", title: "Algorithmic Projections Expansion", desc: "Transitioned from isolated testing sandboxes into active enterprise deployments. Launched real-time telemetry processing overlays to track user retention footprints dynamically." },
      { dateTag: "Dominance Matrix // 2026", title: "Multi-Vertical Enterprise Core", desc: "Today, Rankvertise transforms raw search architecture. Overriding modern programmatic restrictions to build permanent authority structures for globally scaling clients." }
    ],
    s6Heading: "Why We are Fundamentally Different",
    s6Desc: "Conventional agencies lock you into restrictive contracts to optimize for vanity metrics. Rankvertise builds composable technology layers to acquire permanent market gravity.",
    legacyHeading: "The Traditional Agency Retainer",
    legacyPoints: [
      { title: "Vanity Metric Tuning", desc: "Optimizing for surface-level impressions, likes, and soft-clicks while capital efficiency and real pipelines evaporate." },
      { title: "Human Delay Triggers", desc: "Asset execution relies entirely on siloed manual processing, introducing immense latency and communication barriers." },
      { title: "Leased Traction Models", desc: "The moment you stop paying their monthly retainer fee, your visibility footprint instantly zeroes out." }
    ],
    protocolHeading: "The Algorithmic Ingestion Core",
    protocolPoints: [
      { title: "Intent Capture Frameworks", desc: "We isolate and capture high-converting search coordinates directly before your competitors can bid on them." },
      { title: "Automated Ingestion Loops", desc: "Deploying direct machine micro-scripts that continuously inject, map, and track web vitals around the clock." },
      { title: "Permanent Asset Assets", desc: "We construct self-sustaining micro-frontend architectures that compound authority, making your traffic permanent." }
    ]
  });

  // ── 6. SERVICES STATE ──
  const [servicesData, setServicesData] = useState({
    heroTag: "Rankvertise Matrix",
    heroHeadline: "How We Disrupt Markets.",
    heroDesc: "We don't deploy standard, lazy marketing strategies. Rankvertise engineers bespoke, conversion-driven digital architectures that accelerate growth velocity and capture permanent attention.",
    servicesList: [
      {
        id: "seo",
        title: "Search Engine & Traffic Services",
        brief: "Command permanent digital territory. We build semantic structures that place your brand at the absolute hot-spot of human intent.",
        subServices: [
          { name: "Search Engine Optimization (SEO)", desc: "Advanced entity-based architecture to override raw organic search loops." },
          { name: "Local SEO (Google Maps Mastery)", desc: "Hyper-localized citation frameworks capturing regional conversion footprints." },
          { name: "Technical SEO Audits", desc: "Deconstructing core web vitals, rendering pipelines, and automated crawling graphs." },
          { name: "Pay-Per-Click (PPC) Frameworks", desc: "High-yield instant monetization frameworks capturing real-time traffic." }
        ],
        example: "Real-Time Dominance: Imagine an elite fintech platform scaling from zero to 4.2 Million monthly hits without spending a single dollar on ad networks,pure algorithmic authority captures the highest intent users before competitors awake."
      },
      {
        id: "smm",
        title: "Social Media Marketing Funnel",
        brief: "Intercept cultural trends and monetize attention spans. We translate raw engagement numbers into scalable customer acquisition flywheels.",
        subServices: [
          { name: "Social Media Management (SMM)", desc: "Bespoke asset pacing, content curation, and premium aesthetic governance." },
          { name: "Performance Social Advertising", desc: "Laser-targeted paid funnel systems across Meta, LinkedIn, and TikTok ad algorithms." },
          { name: "Influencer Pragmatic Alliances", desc: "Programmatic node tracking to align your product with high-authority cultural creators." },
          { name: "Social Listening Frameworks", desc: "Real-time parsing of market sentiment waves to optimize copy assets instantly." }
        ],
        example: "Real-Time Dominance: A modern D2C brand triggers a structured viral loop across Gen Z demographics,garnering 45,000 orders within 48 hours by executing predictive hook matrices instead of standard corporate posts."
      },
      {
        id: "content",
        title: "Content & Creative Studio",
        brief: "Bespoke storytelling mixed with behavioral metrics. We construct asset structures that possess compounding interest velocities.",
        subServices: [
          { name: "High-Level Copywriting Assets", desc: "Psychology-backed sales letters, whitepapers, and high-authority blog structures." },
          { name: "Cinematic Video Marketing", desc: "High-retention Reels, Shorts, and explainer models mapped to user attention drops." },
          { name: "Bespoke Design Infrastructure", desc: "Architecting elite brand style guides, vectors, and complex spatial UI visuals." }
        ],
        example: "Real-Time Dominance: An enterprise software firm prints data-backed case studies that single-handedly close a $1.2M B2B contract by removing friction loops through pure analytical storytelling."
      },
      {
        id: "webTech",
        title: "Web & Tech Architecture",
        brief: "Engineered for pure speed, clean headless components, and fluid conversion mechanics. We construct fast digital canvases.",
        subServices: [
          { name: "Headless Web Development", desc: "Highly robust React, Next.js, WordPress, or Shopify custom infrastructure setups." },
          { name: "E-Commerce Pipeline Scaling", desc: "Zero-latency transaction channels configured for instantaneous checkout loops." },
          { name: "UI/UX Cognitive Strategy", desc: "Bespoke digital interface layouts designed around modern human scrolling behaviors." }
        ],
        example: "Real-Time Dominance: An international marketplace cuts bounce rates by 42% just by shaving 1.8 seconds off their interface delivery speeds, instantly boosting daily transaction values."
      },
      {
        id: "automation",
        title: "Direct Marketing & Automation",
        brief: "Programmatic nurturing funnels that run round-the-clock. Remove human delay matrices from your sales processing cycles.",
        subServices: [
          { name: "Lifecycle Automation Scripts", desc: "Advanced database trigger flows handling personalized newsletter journeys." },
          { name: "Omnichannel WhatsApp & SMS Engine", desc: "Instantaneous click-to-open interaction channels with immediate processing hooks." },
          { name: "Enterprise CRM Interlock", desc: "Securely bridging external data pipelines with internal conversion systems." }
        ],
        example: "Real-Time Dominance: A modern subscription brand automates its cart-abandonment loops, capturing 28% of dropped leads while its operational team is completely offline."
      },
      {
        id: "branding",
        title: "Branding & Strategy Models",
        brief: "Isolate your business from raw price wars. We program unshakeable brand perception algorithms that command pricing premiums.",
        subServices: [
          { name: "Competitive Gaps Mapping", desc: "Data-driven parsing of competitive sectors to isolate market blindspots." },
          { name: "Corporate PR & Digital Authority", desc: "Securing primary press vectors to maximize domain power matrices." },
          { name: "Online Reputation Management (ORM)", desc: "Continuous monitoring and proactive governance of public brand perceptions." }
        ],
        example: "Real-Time Dominance: A manufacturing group re-positions its brand identity away from utility vendor status into global strategic leadership, doubling its pricing quotes without losing clients."
      }
    ]
  });

  // ── 7. PROGRAMMATIC SEO LOCATIONS STATE ──
  const [locationsData, setLocationsData] = useState([
    {
      slug: "mumbai",
      cityName: "Mumbai",
      heroTitle: "Top Digital Marketing Agency in Mumbai",
      heroSub: "Scaling ambitious brands in Mumbai with high-authority SEO, bespoke social campaigns, and lightning-fast headless digital experiences.",
      metaTitle: "Best Digital Marketing Agency in Mumbai | Rankvertise",
      metaDesc: "Rankvertise is the leading digital marketing agency in Mumbai. Engineered for high ROI, organic traffic velocity, and zero-latency conversion web architectures.",
      stat1Val: "+340%",
      stat1Desc: "Average Organic Authority Acceleration in Mumbai",
      stat2Val: "< 24h",
      stat2Desc: "Dedicated Local Account Pod Response Time",
      stat3Val: "₹18Cr+",
      stat3Desc: "Pipeline Value Generated for Mumbai Clients"
    },
    {
      slug: "new-delhi",
      cityName: "New Delhi",
      heroTitle: "Leading Digital Marketing Agency in New Delhi",
      heroSub: "From Connaught Place to Cyber City, we deploy precision marketing technology layers that dominate local intent and capture permanent market share.",
      metaTitle: "Top Digital Marketing Agency in New Delhi | Rankvertise",
      metaDesc: "Scale your brand with New Delhi's premier digital marketing & performance architecture firm. SEO, web experiences, and paid funnel mastery.",
      stat1Val: "+410%",
      stat1Desc: "Search Share Capture Across Delhi-NCR",
      stat2Val: "< 12h",
      stat2Desc: "Regional Engineering & Operations SLA",
      stat3Val: "₹24Cr+",
      stat3Desc: "Client Growth Capital Acquired"
    }
  ]);

  // ── 8. PRICING PAGE STATE (3M / 6M / 1Y) ──
  const [pricingData, setPricingData] = useState({
    tag: "TRANSPARENT INVESTMENT",
    headline: "Built for Compounding Growth.",
    subheadline: "Choose a growth horizon that matches your ambition. Every tier combines creative velocity, paid acquisition, and search dominance under one dedicated team.",
    plans: [
      {
        id: "3-months",
        duration: "3 MONTHS",
        name: "Growth Launchpad",
        price: "₹45,000",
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
        ctaLink: "/portfolio"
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
        ctaLink: "/portfolio"
      },
      {
        id: "1-year",
        duration: "1 YEAR",
        name: "Market Dominance",
        price: "₹32,000",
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
        ctaLink: "/portfolio"
      }
    ]
  });

  // ── 9. PORTFOLIO SHOWCASE STATE ──
  const [portfolioData, setPortfolioData] = useState({
    tag: "PROOF OF DOMINANCE",
    headline: "Work That Breaks The Scroll.",
    subheadline: "Explore our live campaign ecosystems. Scroll through each brand's growth telemetry on the left while inspecting their actual reels, ad creatives, social grids, and web builds on the right.",
    clients: [
      {
        id: "veloura-skin",
        indexLabel: "01",
        brandName: "Veloura Botanicals",
        industry: "D2C Skincare & Beauty",
        liveUrl: "https://rankvertise.in",
        summary: "Scaled monthly D2C revenue through founder-led hook reels, high-converting Meta creative sprints, and a headless storefront overhaul.",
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
          }
        ]
      }
    ]
  });

  // Synchronize Google Sheet data into Component States
  useEffect(() => {
    if (data) {
      if (data.scroll_stack_data) {
        try { setScrollStackCards(JSON.parse(data.scroll_stack_data)); } catch (e) {}
      }
      if (data.bento_cards_data) {
        try { setBentoCards(JSON.parse(data.bento_cards_data)); } catch (e) {}
      }
      if (data.circular_gallery_data) {
        try { setGalleryItems(JSON.parse(data.circular_gallery_data)); } catch (e) {}
      }
      if (data.client_orbit_data) {
        try { setOrbitClients(JSON.parse(data.client_orbit_data)); } catch (e) {}
      }
      if (data.about_page_data) {
        try { setAboutData(JSON.parse(data.about_page_data)); } catch (e) {}
      }
      if (data.services_page_data) {
        try { setServicesData(JSON.parse(data.services_page_data)); } catch (e) {}
      }
      if (data.seo_locations_data) {
        try { setLocationsData(JSON.parse(data.seo_locations_data)); } catch (e) {}
      }
      if (data.pricing_page_data) {
        try { setPricingData(JSON.parse(data.pricing_page_data)); } catch (e) {}
      }
      if (data.portfolio_page_data) {
        try { setPortfolioData(JSON.parse(data.portfolio_page_data)); } catch (e) {}
      }
    }
  }, [data]);

  useEffect(() => {
    const authSession = sessionStorage.getItem('admin_auth_token');
    if (authSession === 'true') setIsAuthenticated(true);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');

    if (pinInput.trim() === "rank2026") {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth_token', 'true');
      setLoginError('');
    } else {
      setLoginError('Invalid Security PIN');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth_token');
    setIsAuthenticated(false);
  };

  const uploadToCloudinary = async (file) => {
    if (CLOUDINARY_CLOUD_NAME.includes('YOUR_') || CLOUDINARY_UPLOAD_PRESET.includes('YOUR_')) {
      throw new Error('Cloudinary environment credentials are not configured in .env');
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/upload`, {
      method: "POST",
      body: formData
    });

    if (!res.ok) {
      const errorJson = await res.json().catch(() => ({}));
      throw new Error(errorJson.error?.message || `Upload failed with status ${res.status}`);
    }

    const result = await res.json();
    return result.secure_url;
  };

  const saveSectionToSheet = async (key, payload) => {
    setSavingKey(key);
    setStatusMsg(`Saving ${key} to Google Sheets...`);
    try {
      const res = await fetch(GOOGLE_SHEET_API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ key, value: JSON.stringify(payload) })
      });

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);

      setStatusMsg(`Successfully saved ${key}!`);
      refreshData();
    } catch (err) {
      setStatusMsg(`Error saving ${key}: ` + err.message);
    } finally {
      setSavingKey('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login-stage">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <span className="admin-login-tag">RANKVERTISE PORTAL</span>
          <h2>Access Administration</h2>
          <input
            type="password"
            placeholder="Enter Security PIN"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            autoFocus
          />
          {loginError && <p className="admin-error-text">{loginError}</p>}
          <button type="submit" className="admin-btn-primary">Unlock Portal ➔</button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-portal-dashboard">
      <div className="admin-navbar">
        <div>
          <h1>Rankvertise CMS Control Engine</h1>
          <p>Live Dashboard for Home, About Us, Services, Pricing, Portfolio, and Programmatic SEO Locations.</p>
        </div>
        <button onClick={handleLogout} className="admin-logout-btn">Log Out</button>
      </div>

      {statusMsg && <div className="admin-alert-banner">{statusMsg}</div>}

      <div className="admin-tabs-row">
        <button className={activeTab === 'scrollstack' ? 'active' : ''} onClick={() => setActiveTab('scrollstack')}>
          1. ScrollStack
        </button>
        <button className={activeTab === 'bento' ? 'active' : ''} onClick={() => setActiveTab('bento')}>
          2. Magic Bento
        </button>
        <button className={activeTab === 'gallery' ? 'active' : ''} onClick={() => setActiveTab('gallery')}>
          3. Circular Gallery
        </button>
        <button className={activeTab === 'orbit' ? 'active' : ''} onClick={() => setActiveTab('orbit')}>
          4. Client Orbit
        </button>
        <button className={activeTab === 'about' ? 'active' : ''} onClick={() => setActiveTab('about')}>
          5. About Us Page
        </button>
        <button className={activeTab === 'services' ? 'active' : ''} onClick={() => setActiveTab('services')}>
          6. Services Page
        </button>
        <button className={activeTab === 'locations' ? 'active' : ''} onClick={() => setActiveTab('locations')}>
          7. SEO Locations Matrix
        </button>
        <button className={activeTab === 'pricing' ? 'active' : ''} onClick={() => setActiveTab('pricing')}>
          8. Pricing Page
        </button>
        <button className={activeTab === 'portfolio' ? 'active' : ''} onClick={() => setActiveTab('portfolio')}>
          9. Portfolio Showcase
        </button>
      </div>

      <div className="admin-tab-body">
        {/* ── TAB 1: SCROLL STACK ── */}
        {activeTab === 'scrollstack' && (
          <div className="admin-section-box">
            <h3>ScrollStack Cards (5 Cards)</h3>
            <div className="admin-cards-list">
              {scrollStackCards.map((card, idx) => (
                <div key={idx} className="admin-edit-row-card">
                  <span className="admin-badge">Card #{idx + 1}</span>
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => {
                      const updated = [...scrollStackCards];
                      updated[idx].title = e.target.value;
                      setScrollStackCards(updated);
                    }}
                    placeholder="Heading"
                  />
                  <textarea
                    rows={3}
                    value={card.desc}
                    onChange={(e) => {
                      const updated = [...scrollStackCards];
                      updated[idx].desc = e.target.value;
                      setScrollStackCards(updated);
                    }}
                    placeholder="Description text"
                  />
                </div>
              ))}
            </div>
            <button
              className="admin-save-section-btn"
              disabled={savingKey === 'scroll_stack_data'}
              onClick={() => saveSectionToSheet('scroll_stack_data', scrollStackCards)}
            >
              {savingKey === 'scroll_stack_data' ? 'Saving...' : 'Save ScrollStack to Sheet ➔'}
            </button>
          </div>
        )}

        {/* ── TAB 2: MAGIC BENTO ── */}
        {activeTab === 'bento' && (
          <div className="admin-section-box">
            <div className="admin-subhead-row">
              <h3>Magic Bento Metrics</h3>
              <button
                className="admin-btn-secondary"
                onClick={() => setBentoCards([...bentoCards, { color: '#1a0508', title: 'New Stat', description: 'Stat details here', label: 'METRIC', sizeClass: 'bento-small' }])}
              >
                + Add Card
              </button>
            </div>
            <div className="admin-cards-list">
              {bentoCards.map((bento, idx) => (
                <div key={idx} className="admin-edit-row-card">
                  <div className="admin-inline-split">
                    <span className="admin-badge">Bento #{idx + 1}</span>
                    <button className="admin-delete-btn" onClick={() => setBentoCards(bentoCards.filter((_, i) => i !== idx))}>Delete</button>
                  </div>
                  <input type="text" value={bento.label} onChange={(e) => { const u = [...bentoCards]; u[idx].label = e.target.value; setBentoCards(u); }} placeholder="Label" />
                  <input type="text" value={bento.title} onChange={(e) => { const u = [...bentoCards]; u[idx].title = e.target.value; setBentoCards(u); }} placeholder="Title / Value" />
                  <textarea rows={2} value={bento.description} onChange={(e) => { const u = [...bentoCards]; u[idx].description = e.target.value; setBentoCards(u); }} placeholder="Description" />
                </div>
              ))}
            </div>
            <button
              className="admin-save-section-btn"
              disabled={savingKey === 'bento_cards_data'}
              onClick={() => saveSectionToSheet('bento_cards_data', bentoCards)}
            >
              {savingKey === 'bento_cards_data' ? 'Saving...' : 'Save Bento to Sheet ➔'}
            </button>
          </div>
        )}

        {/* ── TAB 3: CIRCULAR GALLERY ── */}
        {activeTab === 'gallery' && (
          <div className="admin-section-box">
            <div className="admin-subhead-row">
              <h3>Circular 3D Gallery Assets</h3>
              <button className="admin-btn-secondary" onClick={() => setGalleryItems([...galleryItems, { image: 'https://picsum.photos/600', text: 'NEW CAMPAIGN' }])}>+ Add Image</button>
            </div>
            <div className="admin-cards-list">
              {galleryItems.map((item, idx) => (
                <div key={idx} className="admin-edit-row-card">
                  <div className="admin-inline-split">
                    <span className="admin-badge">Item #{idx + 1}</span>
                    <button className="admin-delete-btn" onClick={() => setGalleryItems(galleryItems.filter((_, i) => i !== idx))}>Delete</button>
                  </div>
                  {item.image && <img src={item.image} alt="Preview" className="admin-card-preview-thumb" />}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      setStatusMsg(`Uploading image #${idx + 1}...`);
                      try {
                        const url = await uploadToCloudinary(file);
                        const u = [...galleryItems]; u[idx].image = url; setGalleryItems(u);
                        setStatusMsg(`Image #${idx + 1} uploaded!`);
                      } catch (err) { setStatusMsg("Upload failed: " + err.message); }
                    }}
                  />
                  <input type="text" value={item.image} onChange={(e) => { const u = [...galleryItems]; u[idx].image = e.target.value; setGalleryItems(u); }} placeholder="Image URL" />
                  <input type="text" value={item.text} onChange={(e) => { const u = [...galleryItems]; u[idx].text = e.target.value; setGalleryItems(u); }} placeholder="Tag Text" />
                </div>
              ))}
            </div>
            <button
              className="admin-save-section-btn"
              disabled={savingKey === 'circular_gallery_data'}
              onClick={() => saveSectionToSheet('circular_gallery_data', galleryItems)}
            >
              {savingKey === 'circular_gallery_data' ? 'Saving...' : 'Save Gallery to Sheet ➔'}
            </button>
          </div>
        )}

        {/* ── TAB 4: CLIENT ORBIT ── */}
        {activeTab === 'orbit' && (
          <div className="admin-section-box">
            <div className="admin-subhead-row">
              <h3>Client Orbit Logos</h3>
              <button className="admin-btn-secondary" onClick={() => setOrbitClients([...orbitClients, { logo: '', url: 'https://' }])}>+ Add Client</button>
            </div>
            <div className="admin-cards-list">
              {orbitClients.map((client, idx) => (
                <div key={idx} className="admin-edit-row-card">
                  <div className="admin-inline-split">
                    <span className="admin-badge">Client #{idx + 1}</span>
                    <button className="admin-delete-btn" onClick={() => setOrbitClients(orbitClients.filter((_, i) => i !== idx))}>Delete</button>
                  </div>
                  {client.logo && <img src={client.logo} alt="Logo" className="admin-logo-preview-thumb" />}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      setStatusMsg(`Uploading logo #${idx + 1}...`);
                      try {
                        const url = await uploadToCloudinary(file);
                        const u = [...orbitClients]; u[idx].logo = url; setOrbitClients(u);
                        setStatusMsg(`Logo #${idx + 1} uploaded!`);
                      } catch (err) { setStatusMsg("Upload failed: " + err.message); }
                    }}
                  />
                  <input type="text" value={client.logo} onChange={(e) => { const u = [...orbitClients]; u[idx].logo = e.target.value; setOrbitClients(u); }} placeholder="Logo URL" />
                  <input type="text" value={client.url} onChange={(e) => { const u = [...orbitClients]; u[idx].url = e.target.value; setOrbitClients(u); }} placeholder="Target Website URL" />
                </div>
              ))}
            </div>
            <button
              className="admin-save-section-btn"
              disabled={savingKey === 'client_orbit_data'}
              onClick={() => saveSectionToSheet('client_orbit_data', orbitClients)}
            >
              {savingKey === 'client_orbit_data' ? 'Saving...' : 'Save Orbit to Sheet ➔'}
            </button>
          </div>
        )}

        {/* ── TAB 5: ABOUT US (ALL 6 SECTIONS) ── */}
        {activeTab === 'about' && (
          <div className="admin-section-box">
            <h3>About Us Page Configuration</h3>

            <div className="admin-edit-row-card" style={{ marginBottom: '24px' }}>
              <span className="admin-badge">Section 1: The Hero Manifesto & Operations Tagline</span>
              <input 
                type="text" 
                value={aboutData.tag} 
                onChange={(e) => setAboutData({ ...aboutData, tag: e.target.value })} 
                placeholder="Top Operations Tagline (e.g. Rankvertise Operations)" 
              />
              <input 
                type="text" 
                value={aboutData.rotatingTexts?.join(", ")} 
                onChange={(e) => setAboutData({ ...aboutData, rotatingTexts: e.target.value.split(",").map(t => t.trim()) })} 
                placeholder="Rotating Headline Phrases (comma separated)" 
              />
              <textarea 
                rows={3} 
                value={aboutData.manifestoDesc} 
                onChange={(e) => setAboutData({ ...aboutData, manifestoDesc: e.target.value })} 
                placeholder="Manifesto Descriptive Paragraph" 
              />
            </div>

            <div className="admin-edit-row-card" style={{ marginBottom: '24px' }}>
              <span className="admin-badge">Section 2: Velocity Operations Architecture</span>
              <input 
                type="text" 
                value={aboutData.s2Subtag} 
                onChange={(e) => setAboutData({ ...aboutData, s2Subtag: e.target.value })} 
                placeholder="Subtag (e.g. System Telemetry // 02)" 
              />
              <input 
                type="text" 
                value={aboutData.s2Heading} 
                onChange={(e) => setAboutData({ ...aboutData, s2Heading: e.target.value })} 
                placeholder="Section Heading" 
              />
              <textarea 
                rows={2} 
                value={aboutData.s2Lead} 
                onChange={(e) => setAboutData({ ...aboutData, s2Lead: e.target.value })} 
                placeholder="Lead Paragraph" 
              />
              
              <div className="admin-inline-split">
                <input 
                  type="text" 
                  value={aboutData.s2Counter1Val} 
                  onChange={(e) => setAboutData({ ...aboutData, s2Counter1Val: e.target.value })} 
                  placeholder="Counter 1 Value (e.g. +310%)" 
                />
                <input 
                  type="text" 
                  value={aboutData.s2Counter2Val} 
                  onChange={(e) => setAboutData({ ...aboutData, s2Counter2Val: e.target.value })} 
                  placeholder="Counter 2 Value (e.g. -42%)" 
                />
              </div>
              <input 
                type="text" 
                value={aboutData.s2Counter1Text} 
                onChange={(e) => setAboutData({ ...aboutData, s2Counter1Text: e.target.value })} 
                placeholder="Counter 1 Description" 
              />
              <input 
                type="text" 
                value={aboutData.s2Counter2Text} 
                onChange={(e) => setAboutData({ ...aboutData, s2Counter2Text: e.target.value })} 
                placeholder="Counter 2 Description" 
              />
              
              {aboutData.s2Image && <img src={aboutData.s2Image} alt="Parallax Asset" className="admin-card-preview-thumb" />}
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  setStatusMsg("Uploading Section 2 Parallax Image...");
                  try {
                    const url = await uploadToCloudinary(file);
                    setAboutData({ ...aboutData, s2Image: url });
                    setStatusMsg("Parallax Image Uploaded!");
                  } catch (err) {
                    setStatusMsg("Upload failed: " + err.message);
                  }
                }}
              />
              <input 
                type="text" 
                value={aboutData.s2Image} 
                onChange={(e) => setAboutData({ ...aboutData, s2Image: e.target.value })} 
                placeholder="Parallax Image Direct URL" 
              />
            </div>

            <div className="admin-edit-row-card" style={{ marginBottom: '24px' }}>
              <span className="admin-badge">Section 3: The Cross-Functional Growth Core</span>
              <input 
                type="text" 
                value={aboutData.s3Heading || "The Cross-Functional Growth Core"} 
                onChange={(e) => setAboutData({ ...aboutData, s3Heading: e.target.value })} 
                placeholder="Section Heading" 
              />
              <textarea 
                rows={2} 
                value={aboutData.s3Desc || ""} 
                onChange={(e) => setAboutData({ ...aboutData, s3Desc: e.target.value })} 
                placeholder="Brief Description" 
              />

              <h4 style={{ margin: '15px 0 5px 0', color: '#d4a373', fontSize: '0.85rem' }}>Operational Pillars</h4>
              {(aboutData.pillars || []).map((pillar, pIdx) => (
                <div key={pIdx} style={{ background: '#0b0203', padding: '15px', borderRadius: '12px', marginBottom: '10px' }}>
                  <input 
                    type="text" 
                    value={pillar.code} 
                    onChange={(e) => {
                      const u = [...aboutData.pillars];
                      u[pIdx].code = e.target.value;
                      setAboutData({ ...aboutData, pillars: u });
                    }} 
                    placeholder="Pillar Code (e.g. // SYSTEM ENGINEERS)" 
                  />
                  <input 
                    type="text" 
                    value={pillar.title} 
                    onChange={(e) => {
                      const u = [...aboutData.pillars];
                      u[pIdx].title = e.target.value;
                      setAboutData({ ...aboutData, pillars: u });
                    }} 
                    placeholder="Pillar Title" 
                  />
                  <textarea 
                    rows={2} 
                    value={pillar.desc} 
                    onChange={(e) => {
                      const u = [...aboutData.pillars];
                      u[pIdx].desc = e.target.value;
                      setAboutData({ ...aboutData, pillars: u });
                    }} 
                    placeholder="Pillar Description" 
                  />
                </div>
              ))}

              <h4 style={{ margin: '15px 0 5px 0', color: '#d4a373', fontSize: '0.85rem' }}>Priority Client Vision Banner</h4>
              <textarea 
                rows={2} 
                value={aboutData.priorityBannerHero} 
                onChange={(e) => setAboutData({ ...aboutData, priorityBannerHero: e.target.value })} 
                placeholder="Hero Tagline / Quote" 
              />
              <textarea 
                rows={2} 
                value={aboutData.priorityBannerSub} 
                onChange={(e) => setAboutData({ ...aboutData, priorityBannerSub: e.target.value })} 
                placeholder="Sub-statement Description" 
              />
            </div>

            <div className="admin-edit-row-card" style={{ marginBottom: '24px' }}>
              <span className="admin-badge">Section 4: Performance Analytics & Telemetry</span>
              <input 
                type="text" 
                value={aboutData.s4Heading || "Visualizing Disruption Trajectories"} 
                onChange={(e) => setAboutData({ ...aboutData, s4Heading: e.target.value })} 
                placeholder="Section Heading" 
              />
              <textarea 
                rows={2} 
                value={aboutData.s4Desc || ""} 
                onChange={(e) => setAboutData({ ...aboutData, s4Desc: e.target.value })} 
                placeholder="Brief Description" 
              />
              
              <div className="admin-inline-split">
                <input 
                  type="text" 
                  value={aboutData.metric1Val} 
                  onChange={(e) => setAboutData({ ...aboutData, metric1Val: e.target.value })} 
                  placeholder="Metric 1 Value (e.g. 94.2%)" 
                />
                <input 
                  type="text" 
                  value={aboutData.metric2Val} 
                  onChange={(e) => setAboutData({ ...aboutData, metric2Val: e.target.value })} 
                  placeholder="Metric 2 Value (e.g. 0.18s)" 
                />
              </div>
              <input 
                type="text" 
                value={aboutData.metric1Title} 
                onChange={(e) => setAboutData({ ...aboutData, metric1Title: e.target.value })} 
                placeholder="Metric 1 Title" 
              />
              <input 
                type="text" 
                value={aboutData.metric1Desc} 
                onChange={(e) => setAboutData({ ...aboutData, metric1Desc: e.target.value })} 
                placeholder="Metric 1 Description" 
              />
              <input 
                type="text" 
                value={aboutData.metric2Title} 
                onChange={(e) => setAboutData({ ...aboutData, metric2Title: e.target.value })} 
                placeholder="Metric 2 Title" 
              />
              <input 
                type="text" 
                value={aboutData.metric2Desc} 
                onChange={(e) => setAboutData({ ...aboutData, metric2Desc: e.target.value })} 
                placeholder="Metric 2 Description" 
              />
            </div>

            <div className="admin-edit-row-card" style={{ marginBottom: '24px' }}>
              <div className="admin-inline-split">
                <span className="admin-badge">Section 5: Genesis to Market Dominance</span>
                <button 
                  className="admin-btn-secondary"
                  onClick={() => setAboutData({
                    ...aboutData,
                    timeline: [...(aboutData.timeline || []), { dateTag: "Phase Next // 2027", title: "New Milestone", desc: "Milestone detail description." }]
                  })}
                >
                  + Add Milestone
                </button>
              </div>

              <input 
                type="text" 
                value={aboutData.s5Heading || "Genesis to Market Dominance"} 
                onChange={(e) => setAboutData({ ...aboutData, s5Heading: e.target.value })} 
                placeholder="Section Heading" 
              />
              <textarea 
                rows={2} 
                value={aboutData.s5Desc || ""} 
                onChange={(e) => setAboutData({ ...aboutData, s5Desc: e.target.value })} 
                placeholder="Brief Description" 
              />

              {(aboutData.timeline || []).map((milestone, mIdx) => (
                <div key={mIdx} style={{ background: '#0b0203', padding: '15px', borderRadius: '12px', marginTop: '10px' }}>
                  <div className="admin-inline-split">
                    <span className="admin-badge">Node #{mIdx + 1}</span>
                    <button 
                      className="admin-delete-btn" 
                      onClick={() => {
                        const u = aboutData.timeline.filter((_, i) => i !== mIdx);
                        setAboutData({ ...aboutData, timeline: u });
                      }}
                    >
                      Delete
                    </button>
                  </div>
                  <input 
                    type="text" 
                    value={milestone.dateTag} 
                    onChange={(e) => {
                      const u = [...aboutData.timeline];
                      u[mIdx].dateTag = e.target.value;
                      setAboutData({ ...aboutData, timeline: u });
                    }} 
                    placeholder="Phase / Year Tag" 
                  />
                  <input 
                    type="text" 
                    value={milestone.title} 
                    onChange={(e) => {
                      const u = [...aboutData.timeline];
                      u[mIdx].title = e.target.value;
                      setAboutData({ ...aboutData, timeline: u });
                    }} 
                    placeholder="Milestone Title" 
                  />
                  <textarea 
                    rows={2} 
                    value={milestone.desc} 
                    onChange={(e) => {
                      const u = [...aboutData.timeline];
                      u[mIdx].desc = e.target.value;
                      setAboutData({ ...aboutData, timeline: u });
                    }} 
                    placeholder="Milestone Description" 
                  />
                </div>
              ))}
            </div>

            <div className="admin-edit-row-card" style={{ marginBottom: '24px' }}>
              <span className="admin-badge">Section 6: Strategic Divergence</span>
              <input 
                type="text" 
                value={aboutData.s6Heading || "Why We are Fundamentally Different"} 
                onChange={(e) => setAboutData({ ...aboutData, s6Heading: e.target.value })} 
                placeholder="Section Heading" 
              />
              <textarea 
                rows={2} 
                value={aboutData.s6Desc || ""} 
                onChange={(e) => setAboutData({ ...aboutData, s6Desc: e.target.value })} 
                placeholder="Section Brief" 
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '15px' }}>
                <div style={{ background: '#0b0203', padding: '15px', borderRadius: '12px' }}>
                  <h4 style={{ color: '#ff6b6b', margin: '0 0 10px 0' }}>Legacy Framework</h4>
                  <input 
                    type="text" 
                    value={aboutData.legacyHeading || "The Traditional Agency Retainer"} 
                    onChange={(e) => setAboutData({ ...aboutData, legacyHeading: e.target.value })} 
                    placeholder="Column Heading" 
                  />
                  {(aboutData.legacyPoints || []).map((pt, pIdx) => (
                    <div key={pIdx} style={{ marginTop: '10px' }}>
                      <input 
                        type="text" 
                        value={pt.title} 
                        onChange={(e) => {
                          const u = [...aboutData.legacyPoints];
                          u[pIdx].title = e.target.value;
                          setAboutData({ ...aboutData, legacyPoints: u });
                        }} 
                        placeholder="Point Title" 
                      />
                      <textarea 
                        rows={2} 
                        value={pt.desc} 
                        onChange={(e) => {
                          const u = [...aboutData.legacyPoints];
                          u[pIdx].desc = e.target.value;
                          setAboutData({ ...aboutData, legacyPoints: u });
                        }} 
                        placeholder="Point Description" 
                      />
                    </div>
                  ))}
                </div>

                <div style={{ background: '#0b0203', padding: '15px', borderRadius: '12px' }}>
                  <h4 style={{ color: '#d4a373', margin: '0 0 10px 0' }}>Rankvertise Protocol</h4>
                  <input 
                    type="text" 
                    value={aboutData.protocolHeading || "The Algorithmic Ingestion Core"} 
                    onChange={(e) => setAboutData({ ...aboutData, protocolHeading: e.target.value })} 
                    placeholder="Column Heading" 
                  />
                  {(aboutData.protocolPoints || []).map((pt, pIdx) => (
                    <div key={pIdx} style={{ marginTop: '10px' }}>
                      <input 
                        type="text" 
                        value={pt.title} 
                        onChange={(e) => {
                          const u = [...aboutData.protocolPoints];
                          u[pIdx].title = e.target.value;
                          setAboutData({ ...aboutData, protocolPoints: u });
                        }} 
                        placeholder="Point Title" 
                      />
                      <textarea 
                        rows={2} 
                        value={pt.desc} 
                        onChange={(e) => {
                          const u = [...aboutData.protocolPoints];
                          u[pIdx].desc = e.target.value;
                          setAboutData({ ...aboutData, protocolPoints: u });
                        }} 
                        placeholder="Point Description" 
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              className="admin-save-section-btn"
              disabled={savingKey === 'about_page_data'}
              onClick={() => saveSectionToSheet('about_page_data', aboutData)}
            >
              {savingKey === 'about_page_data' ? 'Saving...' : 'Save All 6 About Us Sections to Sheet ➔'}
            </button>
          </div>
        )}

        {/* ── TAB 6: SERVICES PAGE ── */}
        {activeTab === 'services' && (
          <div className="admin-section-box">
            <h3>Services Page Configuration</h3>

            <div className="admin-edit-row-card" style={{ marginBottom: '20px' }}>
              <span className="admin-badge">Hero Section</span>
              <input type="text" value={servicesData.heroTag} onChange={(e) => setServicesData({ ...servicesData, heroTag: e.target.value })} placeholder="Hero Tag" />
              <input type="text" value={servicesData.heroHeadline} onChange={(e) => setServicesData({ ...servicesData, heroHeadline: e.target.value })} placeholder="Hero Headline" />
              <textarea rows={3} value={servicesData.heroDesc} onChange={(e) => setServicesData({ ...servicesData, heroDesc: e.target.value })} placeholder="Hero Description" />
            </div>

            <div className="admin-cards-list">
              {servicesData.servicesList.map((srv, idx) => (
                <div key={srv.id} className="admin-edit-row-card">
                  <span className="admin-badge">Service #{idx + 1} ({srv.id.toUpperCase()})</span>
                  <input 
                    type="text" 
                    value={srv.title} 
                    onChange={(e) => {
                      const u = [...servicesData.servicesList]; 
                      u[idx].title = e.target.value; 
                      setServicesData({ ...servicesData, servicesList: u });
                    }} 
                    placeholder="Service Title" 
                  />
                  <textarea 
                    rows={2} 
                    value={srv.brief} 
                    onChange={(e) => {
                      const u = [...servicesData.servicesList]; 
                      u[idx].brief = e.target.value; 
                      setServicesData({ ...servicesData, servicesList: u });
                    }} 
                    placeholder="Service Brief" 
                  />
                  <textarea 
                    rows={3} 
                    value={srv.example} 
                    onChange={(e) => {
                      const u = [...servicesData.servicesList]; 
                      u[idx].example = e.target.value; 
                      setServicesData({ ...servicesData, servicesList: u });
                    }} 
                    placeholder="Superiority Example Text" 
                  />
                </div>
              ))}
            </div>

            <button
              className="admin-save-section-btn"
              disabled={savingKey === 'services_page_data'}
              onClick={() => saveSectionToSheet('services_page_data', servicesData)}
            >
              {savingKey === 'services_page_data' ? 'Saving...' : 'Save Services Page to Sheet ➔'}
            </button>
          </div>
        )}

        {/* ── TAB 7: PROGRAMMATIC SEO LOCATIONS ── */}
        {activeTab === 'locations' && (
          <div className="admin-section-box">
            <div className="admin-subhead-row">
              <div>
                <h3>Programmatic SEO Locations Matrix</h3>
                <p style={{ color: 'rgba(245, 235, 224, 0.6)', margin: '4px 0 0 0', fontSize: '0.85rem' }}>
                  Create customized local landing pages. Adding a location instantly generates <code>rankvertise.in/[slug]</code> and <code>rankvertise.in/services/[slug]</code>.
                </p>
              </div>
              <button 
                className="admin-btn-secondary"
                onClick={() => setLocationsData([
                  ...locationsData, 
                  {
                    slug: "bangalore",
                    cityName: "Bangalore",
                    heroTitle: "Premier Digital Marketing Agency in Bangalore",
                    heroSub: "Powering tech startups and enterprise hubs across Bangalore with algorithmic SEO frameworks and rapid-conversion web infrastructures.",
                    metaTitle: "Best Digital Marketing Agency in Bangalore | Rankvertise",
                    metaDesc: "Looking to scale your brand in Bangalore? Rankvertise builds compounding organic search architectures, viral media loops, and zero-latency web codebases.",
                    stat1Val: "+380%",
                    stat1Desc: "Average Organic Traction Surge in Bangalore",
                    stat2Val: "< 18h",
                    stat2Desc: "Dedicated Core Deployment Velocity",
                    stat3Val: "₹15Cr+",
                    stat3Desc: "Transaction Volume Scaled"
                  }
                ])}
              >
                + Add New Location
              </button>
            </div>

            <div className="admin-cards-list">
              {locationsData.map((loc, idx) => (
                <div key={idx} className="admin-edit-row-card">
                  <div className="admin-inline-split">
                    <span className="admin-badge">
                      Routes: /{loc.slug} & /services/{loc.slug}
                    </span>
                    <button 
                      className="admin-delete-btn" 
                      onClick={() => setLocationsData(locationsData.filter((_, i) => i !== idx))}
                    >
                      Delete
                    </button>
                  </div>

                  <label style={{ fontSize: '0.72rem', color: '#d4a373', fontWeight: 800 }}>
                    URL SLUG (Must be lowercase, hyphens only):
                  </label>
                  <input 
                    type="text" 
                    value={loc.slug} 
                    onChange={(e) => {
                      const u = [...locationsData];
                      u[idx].slug = e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
                      setLocationsData(u);
                    }} 
                    placeholder="e.g. pune, hyderabad, kolkata" 
                  />

                  <label style={{ fontSize: '0.72rem', color: '#d4a373', fontWeight: 800 }}>
                    CITY / REGION DISPLAY NAME:
                  </label>
                  <input 
                    type="text" 
                    value={loc.cityName} 
                    onChange={(e) => {
                      const u = [...locationsData];
                      u[idx].cityName = e.target.value;
                      setLocationsData(u);
                    }} 
                    placeholder="e.g. Pune or Delhi-NCR" 
                  />

                  <label style={{ fontSize: '0.72rem', color: '#d4a373', fontWeight: 800 }}>
                    HERO H1 HEADLINE (Target Keyword):
                  </label>
                  <input 
                    type="text" 
                    value={loc.heroTitle} 
                    onChange={(e) => {
                      const u = [...locationsData];
                      u[idx].heroTitle = e.target.value;
                      setLocationsData(u);
                    }} 
                    placeholder="e.g. Digital Marketing Agency in Pune" 
                  />

                  <label style={{ fontSize: '0.72rem', color: '#d4a373', fontWeight: 800 }}>
                    LOCALIZED VALUE PROPOSITION:
                  </label>
                  <textarea 
                    rows={2} 
                    value={loc.heroSub} 
                    onChange={(e) => {
                      const u = [...locationsData];
                      u[idx].heroSub = e.target.value;
                      setLocationsData(u);
                    }} 
                    placeholder="Elevator pitch explaining why local brands should hire you..." 
                  />

                  <label style={{ fontSize: '0.72rem', color: '#d4a373', fontWeight: 800 }}>
                    SEARCH META TITLE:
                  </label>
                  <input 
                    type="text" 
                    value={loc.metaTitle} 
                    onChange={(e) => {
                      const u = [...locationsData];
                      u[idx].metaTitle = e.target.value;
                      setLocationsData(u);
                    }} 
                    placeholder="e.g. Best Digital Marketing Agency in Pune | Rankvertise" 
                  />

                  <label style={{ fontSize: '0.72rem', color: '#d4a373', fontWeight: 800 }}>
                    SEARCH META DESCRIPTION (150-160 characters):
                  </label>
                  <textarea 
                    rows={2} 
                    value={loc.metaDesc} 
                    onChange={(e) => {
                      const u = [...locationsData];
                      u[idx].metaDesc = e.target.value;
                      setLocationsData(u);
                    }} 
                    placeholder="Summary for Google SERP snippet..." 
                  />

                  <label style={{ fontSize: '0.72rem', color: '#d4a373', fontWeight: 800 }}>
                    LOCAL TELEMETRY STATS:
                  </label>
                  <div className="admin-inline-split">
                    <input 
                      type="text" 
                      value={loc.stat1Val} 
                      onChange={(e) => { const u = [...locationsData]; u[idx].stat1Val = e.target.value; setLocationsData(u); }} 
                      placeholder="Stat 1 (e.g. +340%)" 
                    />
                    <input 
                      type="text" 
                      value={loc.stat2Val} 
                      onChange={(e) => { const u = [...locationsData]; u[idx].stat2Val = e.target.value; setLocationsData(u); }} 
                      placeholder="Stat 2 (e.g. < 24h)" 
                    />
                    <input 
                      type="text" 
                      value={loc.stat3Val} 
                      onChange={(e) => { const u = [...locationsData]; u[idx].stat3Val = e.target.value; setLocationsData(u); }} 
                      placeholder="Stat 3 (e.g. ₹20Cr+)" 
                    />
                  </div>
                  <input 
                    type="text" 
                    value={loc.stat1Desc} 
                    onChange={(e) => { const u = [...locationsData]; u[idx].stat1Desc = e.target.value; setLocationsData(u); }} 
                    placeholder="Stat 1 Label" 
                  />
                  <input 
                    type="text" 
                    value={loc.stat2Desc} 
                    onChange={(e) => { const u = [...locationsData]; u[idx].stat2Desc = e.target.value; setLocationsData(u); }} 
                    placeholder="Stat 2 Label" 
                  />
                  <input 
                    type="text" 
                    value={loc.stat3Desc} 
                    onChange={(e) => { const u = [...locationsData]; u[idx].stat3Desc = e.target.value; setLocationsData(u); }} 
                    placeholder="Stat 3 Label" 
                  />
                </div>
              ))}
            </div>

            <button
              className="admin-save-section-btn"
              disabled={savingKey === 'seo_locations_data'}
              onClick={() => saveSectionToSheet('seo_locations_data', locationsData)}
            >
              {savingKey === 'seo_locations_data' ? 'Saving...' : 'Save All SEO Locations to Sheet ➔'}
            </button>
          </div>
        )}

        {/* ── TAB 8: PRICING PAGE ── */}
        {activeTab === 'pricing' && (
          <div className="admin-section-box">
            <h3>Pricing Page Packages (3M / 6M / 1Y)</h3>

            <div className="admin-edit-row-card" style={{ marginBottom: '20px' }}>
              <span className="admin-badge">Header Copy</span>
              <input
                type="text"
                value={pricingData.tag}
                onChange={(e) => setPricingData({ ...pricingData, tag: e.target.value })}
                placeholder="Top Tagline"
              />
              <input
                type="text"
                value={pricingData.headline}
                onChange={(e) => setPricingData({ ...pricingData, headline: e.target.value })}
                placeholder="Main Headline"
              />
              <textarea
                rows={2}
                value={pricingData.subheadline}
                onChange={(e) => setPricingData({ ...pricingData, subheadline: e.target.value })}
                placeholder="Subheadline"
              />
            </div>

            <div className="admin-cards-list">
              {(pricingData.plans || []).map((plan, idx) => (
                <div key={plan.id || idx} className="admin-edit-row-card">
                  <span className="admin-badge">Package #{idx + 1} ({plan.duration})</span>
                  <div className="admin-inline-split">
                    <input
                      type="text"
                      value={plan.duration}
                      onChange={(e) => {
                        const u = [...pricingData.plans];
                        u[idx].duration = e.target.value;
                        setPricingData({ ...pricingData, plans: u });
                      }}
                      placeholder="Duration (e.g. 3 MONTHS)"
                    />
                    <input
                      type="text"
                      value={plan.badge}
                      onChange={(e) => {
                        const u = [...pricingData.plans];
                        u[idx].badge = e.target.value;
                        setPricingData({ ...pricingData, plans: u });
                      }}
                      placeholder="Badge (optional, e.g. MOST POPULAR)"
                    />
                  </div>
                  <div className="admin-inline-split">
                    <input
                      type="text"
                      value={plan.name}
                      onChange={(e) => {
                        const u = [...pricingData.plans];
                        u[idx].name = e.target.value;
                        setPricingData({ ...pricingData, plans: u });
                      }}
                      placeholder="Plan Name"
                    />
                    <input
                      type="text"
                      value={plan.price}
                      onChange={(e) => {
                        const u = [...pricingData.plans];
                        u[idx].price = e.target.value;
                        setPricingData({ ...pricingData, plans: u });
                      }}
                      placeholder="Price (e.g. ₹45,000)"
                    />
                  </div>
                  <input
                    type="text"
                    value={plan.billingNote}
                    onChange={(e) => {
                      const u = [...pricingData.plans];
                      u[idx].billingNote = e.target.value;
                      setPricingData({ ...pricingData, plans: u });
                    }}
                    placeholder="Billing Note (e.g. per month • billed quarterly)"
                  />
                  <textarea
                    rows={2}
                    value={plan.summary}
                    onChange={(e) => {
                      const u = [...pricingData.plans];
                      u[idx].summary = e.target.value;
                      setPricingData({ ...pricingData, plans: u });
                    }}
                    placeholder="Short Plan Summary"
                  />
                  <label style={{ fontSize: '0.72rem', color: '#d4a373', fontWeight: 800 }}>
                    INCLUDED SERVICES (One feature per line):
                  </label>
                  <textarea
                    rows={5}
                    value={(plan.features || []).join('\n')}
                    onChange={(e) => {
                      const u = [...pricingData.plans];
                      u[idx].features = e.target.value.split('\n').filter((line) => line.trim() !== '');
                      setPricingData({ ...pricingData, plans: u });
                    }}
                    placeholder="Enter each service on a new line"
                  />
                  <input
                    type="text"
                    value={plan.ctaText}
                    onChange={(e) => {
                      const u = [...pricingData.plans];
                      u[idx].ctaText = e.target.value;
                      setPricingData({ ...pricingData, plans: u });
                    }}
                    placeholder="Button Text"
                  />
                </div>
              ))}
            </div>

            <button
              className="admin-save-section-btn"
              disabled={savingKey === 'pricing_page_data'}
              onClick={() => saveSectionToSheet('pricing_page_data', pricingData)}
            >
              {savingKey === 'pricing_page_data' ? 'Saving...' : 'Save Pricing Page to Sheet ➔'}
            </button>
          </div>
        )}

        {/* ── TAB 9: PORTFOLIO SHOWCASE ── */}
        {activeTab === 'portfolio' && (
          <div className="admin-section-box">
            <div className="admin-subhead-row">
              <h3>Portfolio Brand Showcases (Left Stats + Right Assets)</h3>
              <button
                className="admin-btn-secondary"
                onClick={() => {
                  const nextNum = (portfolioData.clients?.length || 0) + 1;
                  setPortfolioData({
                    ...portfolioData,
                    clients: [
                      ...(portfolioData.clients || []),
                      {
                        id: `client-${Date.now()}`,
                        indexLabel: nextNum < 10 ? `0${nextNum}` : `${nextNum}`,
                        brandName: "New Client Brand",
                        industry: "D2C / SaaS",
                        liveUrl: "https://rankvertise.in",
                        summary: "Short summary of growth strategy and execution.",
                        metrics: [
                          { value: "4.5x", label: "ROAS" },
                          { value: "+250%", label: "Organic Reach" },
                          { value: "-30%", label: "CAC Drop" }
                        ],
                        deliverables: ["Reels", "Meta Ads", "SEO"],
                        assets: [
                          {
                            id: `asset-${Date.now()}`,
                            type: "post",
                            title: "Campaign Creative #1",
                            statBadge: "1.2M Reach",
                            aspectClass: "asset-square",
                            mediaUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
                            caption: "Campaign asset highlight."
                          }
                        ]
                      }
                    ]
                  });
                }}
              >
                + Add Brand Showcase
              </button>
            </div>

            <div className="admin-edit-row-card" style={{ marginBottom: '20px' }}>
              <span className="admin-badge">Portfolio Header Copy</span>
              <input
                type="text"
                value={portfolioData.tag}
                onChange={(e) => setPortfolioData({ ...portfolioData, tag: e.target.value })}
                placeholder="Top Tag"
              />
              <input
                type="text"
                value={portfolioData.headline}
                onChange={(e) => setPortfolioData({ ...portfolioData, headline: e.target.value })}
                placeholder="Headline"
              />
              <textarea
                rows={2}
                value={portfolioData.subheadline}
                onChange={(e) => setPortfolioData({ ...portfolioData, subheadline: e.target.value })}
                placeholder="Subheadline"
              />
            </div>

            <div className="admin-cards-list">
              {(portfolioData.clients || []).map((client, cIdx) => (
                <div key={client.id || cIdx} className="admin-edit-row-card">
                  <div className="admin-inline-split">
                    <span className="admin-badge">Brand #{cIdx + 1}: {client.brandName}</span>
                    <button
                      className="admin-delete-btn"
                      onClick={() =>
                        setPortfolioData({
                          ...portfolioData,
                          clients: portfolioData.clients.filter((_, i) => i !== cIdx)
                        })
                      }
                    >
                      Delete Brand
                    </button>
                  </div>

                  <div className="admin-inline-split">
                    <input
                      type="text"
                      value={client.brandName}
                      onChange={(e) => {
                        const u = [...portfolioData.clients];
                        u[cIdx].brandName = e.target.value;
                        setPortfolioData({ ...portfolioData, clients: u });
                      }}
                      placeholder="Brand Name"
                    />
                    <input
                      type="text"
                      value={client.industry}
                      onChange={(e) => {
                        const u = [...portfolioData.clients];
                        u[cIdx].industry = e.target.value;
                        setPortfolioData({ ...portfolioData, clients: u });
                      }}
                      placeholder="Industry"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={client.summary}
                    onChange={(e) => {
                      const u = [...portfolioData.clients];
                      u[cIdx].summary = e.target.value;
                      setPortfolioData({ ...portfolioData, clients: u });
                    }}
                    placeholder="Brand Growth Summary"
                  />

                  <input
                    type="text"
                    value={(client.deliverables || []).join(', ')}
                    onChange={(e) => {
                      const u = [...portfolioData.clients];
                      u[cIdx].deliverables = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                      setPortfolioData({ ...portfolioData, clients: u });
                    }}
                    placeholder="Deliverables (comma separated: Viral Reels, Meta Ads, SEO)"
                  />

                  <input
                    type="text"
                    value={client.liveUrl || ''}
                    onChange={(e) => {
                      const u = [...portfolioData.clients];
                      u[cIdx].liveUrl = e.target.value;
                      setPortfolioData({ ...portfolioData, clients: u });
                    }}
                    placeholder="Live Website / Instagram URL"
                  />

                  <label style={{ fontSize: '0.72rem', color: '#d4a373', fontWeight: 800 }}>
                    3 GROWTH METRICS (Left Panel):
                  </label>
                  {(client.metrics || []).map((m, mIdx) => (
                    <div key={mIdx} className="admin-inline-split">
                      <input
                        type="text"
                        value={m.value}
                        onChange={(e) => {
                          const u = [...portfolioData.clients];
                          u[cIdx].metrics[mIdx].value = e.target.value;
                          setPortfolioData({ ...portfolioData, clients: u });
                        }}
                        placeholder="Stat (e.g. 5.4x)"
                      />
                      <input
                        type="text"
                        value={m.label}
                        onChange={(e) => {
                          const u = [...portfolioData.clients];
                          u[cIdx].metrics[mIdx].label = e.target.value;
                          setPortfolioData({ ...portfolioData, clients: u });
                        }}
                        placeholder="Label (e.g. Blended ROAS)"
                      />
                    </div>
                  ))}

                  <div className="admin-inline-split" style={{ marginTop: '12px' }}>
                    <label style={{ fontSize: '0.75rem', color: '#d4a373', fontWeight: 800 }}>
                      CREATIVE ASSETS (Posts, Reels, Ads, Web Shots):
                    </label>
                    <button
                      className="admin-btn-secondary"
                      onClick={() => {
                        const u = [...portfolioData.clients];
                        u[cIdx].assets = [
                          ...(u[cIdx].assets || []),
                          {
                            id: `asset-${Date.now()}`,
                            type: 'post',
                            title: 'New Creative Asset',
                            statBadge: '1.5M Reach',
                            aspectClass: 'asset-square',
                            mediaUrl: '',
                            caption: 'Asset details here.'
                          }
                        ];
                        setPortfolioData({ ...portfolioData, clients: u });
                      }}
                    >
                      + Add Asset
                    </button>
                  </div>

                  {(client.assets || []).map((asset, aIdx) => (
                    <div
                      key={asset.id || aIdx}
                      style={{ background: '#0b0203', padding: '14px', borderRadius: '12px', marginTop: '10px' }}
                    >
                      <div className="admin-inline-split">
                        <span className="admin-badge">Asset #{aIdx + 1}</span>
                        <button
                          className="admin-delete-btn"
                          onClick={() => {
                            const u = [...portfolioData.clients];
                            u[cIdx].assets = u[cIdx].assets.filter((_, i) => i !== aIdx);
                            setPortfolioData({ ...portfolioData, clients: u });
                          }}
                        >
                          Remove Asset
                        </button>
                      </div>

                      {asset.mediaUrl && (
                        <img src={asset.mediaUrl} alt="Asset Preview" className="admin-card-preview-thumb" />
                      )}

                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files[0];
                          if (!file) return;
                          setStatusMsg(`Uploading asset #${aIdx + 1} for ${client.brandName}...`);
                          try {
                            const url = await uploadToCloudinary(file);
                            const u = [...portfolioData.clients];
                            u[cIdx].assets[aIdx].mediaUrl = url;
                            setPortfolioData({ ...portfolioData, clients: u });
                            setStatusMsg(`Asset #${aIdx + 1} uploaded to Cloudinary!`);
                          } catch (err) {
                            setStatusMsg("Upload failed: " + err.message);
                          }
                        }}
                      />

                      <input
                        type="text"
                        value={asset.mediaUrl}
                        onChange={(e) => {
                          const u = [...portfolioData.clients];
                          u[cIdx].assets[aIdx].mediaUrl = e.target.value;
                          setPortfolioData({ ...portfolioData, clients: u });
                        }}
                        placeholder="Cloudinary Image URL"
                      />

                      <div className="admin-inline-split">
                        <select
                          value={asset.type}
                          onChange={(e) => {
                            const u = [...portfolioData.clients];
                            u[cIdx].assets[aIdx].type = e.target.value;
                            setPortfolioData({ ...portfolioData, clients: u });
                          }}
                          style={{ padding: '10px', borderRadius: '8px', background: '#1a0508', color: '#f5ebe0', border: '1px solid rgba(245,235,224,0.2)' }}
                        >
                          <option value="reel">Reel / Video (9:16)</option>
                          <option value="post">Social Post (1:1)</option>
                          <option value="ad">Ad Creative</option>
                          <option value="web">Web UI Screenshot</option>
                        </select>

                        <select
                          value={asset.aspectClass}
                          onChange={(e) => {
                            const u = [...portfolioData.clients];
                            u[cIdx].assets[aIdx].aspectClass = e.target.value;
                            setPortfolioData({ ...portfolioData, clients: u });
                          }}
                          style={{ padding: '10px', borderRadius: '8px', background: '#1a0508', color: '#f5ebe0', border: '1px solid rgba(245,235,224,0.2)' }}
                        >
                          <option value="asset-square">Square Card</option>
                          <option value="asset-tall">Tall Vertical (Reel)</option>
                          <option value="asset-wide">Wide Banner (Web UI)</option>
                        </select>
                      </div>

                      <div className="admin-inline-split">
                        <input
                          type="text"
                          value={asset.title}
                          onChange={(e) => {
                            const u = [...portfolioData.clients];
                            u[cIdx].assets[aIdx].title = e.target.value;
                            setPortfolioData({ ...portfolioData, clients: u });
                          }}
                          placeholder="Asset Title"
                        />
                        <input
                          type="text"
                          value={asset.statBadge}
                          onChange={(e) => {
                            const u = [...portfolioData.clients];
                            u[cIdx].assets[aIdx].statBadge = e.target.value;
                            setPortfolioData({ ...portfolioData, clients: u });
                          }}
                          placeholder="Proof Badge (e.g. 1.8M Views)"
                        />
                      </div>

                      <input
                        type="text"
                        value={asset.caption}
                        onChange={(e) => {
                          const u = [...portfolioData.clients];
                          u[cIdx].assets[aIdx].caption = e.target.value;
                          setPortfolioData({ ...portfolioData, clients: u });
                        }}
                        placeholder="Short Lightbox Caption"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <button
              className="admin-save-section-btn"
              disabled={savingKey === 'portfolio_page_data'}
              onClick={() => saveSectionToSheet('portfolio_page_data', portfolioData)}
            >
              {savingKey === 'portfolio_page_data' ? 'Saving...' : 'Save Portfolio Showcase to Sheet ➔'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}