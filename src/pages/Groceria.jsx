import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import './Groceria.css'

export default function Groceria() {
  const [activeSection, setActiveSection] = useState('01')
  const [activeCard, setActiveCard] = useState(0)
  const [isShuffling, setIsShuffling] = useState(false)
  const [isDeckPaused, setIsDeckPaused] = useState(false)
  const shuffleTimerRef = useRef(null)

  const deckImages = [
    { src: '/gr_assets/deck/deck_1.jpg', alt: 'Fresh grocery store fruit aisle' },
    { src: '/gr_assets/deck/deck_2.jpg', alt: 'Shopper comparing packaged groceries on shelf' },
    { src: '/gr_assets/deck/deck_3.jpg', alt: 'Organizing fresh lemons and pantry jars in basket' },
    { src: '/gr_assets/deck/deck_4.jpg', alt: 'Shopper picking grocery item with red basket' },
  ]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const triggerShuffle = () => {
    if (isShuffling) return
    setIsShuffling(true)
    shuffleTimerRef.current = setTimeout(() => {
      setActiveCard((prev) => (prev + 1) % deckImages.length)
      setIsShuffling(false)
    }, 360)
  }

  useEffect(() => {
    if (isDeckPaused) return
    const interval = setInterval(() => {
      triggerShuffle()
    }, 2600)
    return () => {
      clearInterval(interval)
      if (shuffleTimerRef.current) clearTimeout(shuffleTimerRef.current)
    }
  }, [isDeckPaused, isShuffling])

  const scrollToSection = (id, num) => {
    setActiveSection(num)
    const element = document.getElementById(id)
    if (element) {
      const yOffset = -80
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const figmaProtoUrl =
    'https://www.figma.com/proto/Zx2YzJqTuFbj8zqVPgRlGx/uedp4-sem-6?node-id=297-165&viewport=844%2C576%2C0.23&t=UpdFL1xfs7k4woT5-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=504%3A2797&show-proto-sidebar=1&page-id=297%3A164'
  const figmaEmbedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaProtoUrl)}`

  const sectionsList = [
    { id: 'section-01', num: '01', title: 'Project Intro' },
    { id: 'section-02', num: '02', title: 'Brief & Scope' },
    { id: 'section-03', num: '03', title: 'The Problem' },
    { id: 'section-04', num: '04', title: 'Research & Findings' },
    { id: 'section-05', num: '05', title: 'Users & Personas' },
    { id: 'section-06', num: '06', title: 'Design Opportunity' },
    { id: 'section-07', num: '07', title: 'Information Architecture' },
    { id: 'section-08', num: '08', title: 'Key User Flow' },
    { id: 'section-09', num: '09', title: 'Wireframes' },
    { id: 'section-10', num: '10', title: 'Design Focus' },
    { id: 'section-11', num: '11', title: 'Visual Direction & UI Kit' },
    { id: 'section-12', num: '12', title: 'Final UI & Price Comparison' },
    { id: 'section-13', num: '13', title: 'User Testing' },
    { id: 'section-14', num: '14', title: 'The Experience' },
    { id: 'section-15', num: '15', title: 'Outcome & Reflection' },
  ]

  return (
    <div className="gr-page">
      <Header />

      <main className="gr-main">
        {/* Top Navigation Back Link */}
        <div className="gr-back-container">
          <Link to="/work" className="gr-back-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to Work
          </Link>
        </div>

        {/* Cover Hero Header Section */}
        <section className="gr-cover-section">
          <div className="gr-container gr-cover-container">
            <h1 className="gr-giant-cover-title">
              Gro<span className="highlight-maroon">ceria</span>
            </h1>

            <div className="gr-cover-split">
              {/* Left Side: Autoplaying Hand-Shuffled Photo Deck */}
              <div className="gr-cover-deck-col">
                <div
                  className="gr-photo-deck"
                  onMouseEnter={() => setIsDeckPaused(true)}
                  onMouseLeave={() => setIsDeckPaused(false)}
                  onClick={triggerShuffle}
                  role="button"
                  tabIndex={0}
                  aria-label="Shuffle Groceria context photos"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      triggerShuffle()
                    }
                  }}
                >
                  {deckImages.map((img, idx) => {
                    const pos = (idx - activeCard + deckImages.length) % deckImages.length
                    const stateClass = isShuffling && pos === 0 ? 'is-shuffling-out' : `slot-${pos}`
                    return (
                      <div key={img.src} className={`gr-deck-card ${stateClass}`}>
                        <img src={img.src} alt={img.alt} className="gr-deck-img" />
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Right Side: Table of Contents Index Menu */}
              <div className="gr-index-menu-wrapper">
                <div className="gr-index-menu-line" />
                <div className="gr-index-menu">
                  {sectionsList.map((sec) => (
                    <button
                      key={sec.num}
                      className={`gr-index-item ${activeSection === sec.num ? 'active' : ''}`}
                      onClick={() => scrollToSection(sec.id, sec.num)}
                    >
                      <span className="gr-index-title">{sec.title}</span>
                      <span className="gr-index-num">{sec.num}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 01 PROJECT INTRO ================= */}
        <section id="section-01" className="gr-section gr-intro-section">
          <div className="gr-container">
            <div className="gr-section-tag">01 PROJECT INTRO</div>

            <h2 className="gr-hero-title">
              GRO<span className="highlight-maroon">CERIA</span>
            </h2>

            <h3 className="gr-hero-subtitle">
              Smart grocery management, made simpler.
            </h3>

            <p className="gr-hero-desc">
              A unified grocery management experience designed to simplify everyday shopping decisions, compare prices across platforms, organize household needs and reduce food waste.
            </p>

            {/* Meta Grid */}
            <div className="gr-meta-grid">
              <div className="gr-meta-item">
                <span className="gr-meta-label">ROLE</span>
                <span className="gr-meta-val">UI/UX Designer</span>
              </div>
              <div className="gr-meta-item">
                <span className="gr-meta-label">PLATFORM</span>
                <span className="gr-meta-val">Mobile Application</span>
              </div>
              <div className="gr-meta-item">
                <span className="gr-meta-label">PROJECT TYPE</span>
                <span className="gr-meta-val">Academic UX/UI Project · UEDP-4</span>
              </div>
              <div className="gr-meta-item">
                <span className="gr-meta-label">RESEARCH SAMPLE</span>
                <span className="gr-meta-val">92 Survey Responses · 5 Testing Participants</span>
              </div>
            </div>

            {/* Hero Banner */}
            <div className="gr-hero-banner-horizontal">
              <img
                src="/gr_assets/gr_hero_hand_mockup.png"
                alt="Groceria Mobile App Hero Mockup"
                className="gr-hero-img-horizontal gr-hd-image"
              />
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 02 BRIEF & SCOPE ================= */}
        <section id="section-02" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">02 BRIEF &amp; SCOPE</div>

            <div className="gr-editorial-grid gr-2col">
              <div className="gr-editorial-col">
                <h3 className="gr-col-heading">THE <span className="highlight-maroon">BRIEF</span></h3>
                <p className="gr-text">
                  Grocery management is often more complicated than it needs to be. People switch between multiple grocery applications to compare prices, maintain shopping lists, track expenses and check product availability.
                </p>
                <p className="gr-text">
                  Meanwhile, forgotten items, poor expiry tracking and unplanned purchases contribute to unnecessary spending and food waste. Groceria explores how these disconnected activities can come together in one intuitive platform.
                </p>
                <p className="gr-text">
                  The objective was to design a smart grocery management application that reduces everyday <strong>cognitive load</strong> and makes grocery planning more organized, efficient and manageable.
                </p>
              </div>

              <div className="gr-editorial-col">
                <h3 className="gr-col-heading">SCOPE OF <span className="highlight-maroon">WORK</span></h3>
                <ul className="gr-scope-list">
                  <li>UX Research</li>
                  <li>User Surveys</li>
                  <li>Competitive Analysis</li>
                  <li>User Behaviour Analysis</li>
                  <li>User Personas</li>
                  <li>User Flows</li>
                  <li>Information Architecture</li>
                  <li>Wireframing</li>
                  <li>Interaction Design</li>
                  <li>Mobile UI Design</li>
                  <li>Prototyping</li>
                  <li>Usability Testing</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 03 THE PROBLEM ================= */}
        <section id="section-03" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">03 THE PROBLEM</div>

            <h3 className="gr-col-heading">THE <span className="highlight-maroon">PROBLEM</span></h3>
            <h4 className="gr-headline-sub">Grocery management is not a shopping problem. It's a cognitive load problem.</h4>

            <div className="gr-text-block">
              <p className="gr-text">
                Managing groceries involves more than purchasing products. Users constantly switch between platforms to find better prices, remember what they need, coordinate with family members and keep track of what is already available at home.
              </p>
              <p className="gr-text">
                This fragmented experience creates unnecessary mental effort, missed purchases, overspending and food wastage.
              </p>
            </div>

            <div className="gr-callout-box">
              <span className="gr-callout-label">THE PROBLEM STATEMENT</span>
              <p className="gr-callout-text">
                People lack a unified and intuitive way to manage their grocery needs, compare prices and coordinate household shopping, resulting in fragmented decision-making and inefficient grocery management.
              </p>
            </div>

            {/* Scenario Storyboard Visual */}
            <div className="gr-visual-frame">
              <div className="gr-visual-header">
                <span className="gr-visual-tag">SCENARIO STORYBOARD</span>
                <span className="gr-visual-sub">From noticing missing groceries to comparing prices and updating inventory</span>
              </div>
              <div className="gr-visual-img-wrap">
                <img
                  src="/gr_assets/gr_storyboard.png"
                  alt="Groceria Scenario Storyboard"
                  className="gr-visual-img gr-hd-image"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 04 RESEARCH & FINDINGS ================= */}
        <section id="section-04" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">04 RESEARCH &amp; FINDINGS</div>

            <h3 className="gr-col-heading"><span className="highlight-maroon">RESEARCH</span></h3>
            <h4 className="gr-headline-sub">Understanding everyday grocery habits.</h4>
            <p className="gr-text gr-mb-lg">
              To understand how people plan, purchase and manage groceries, I conducted primary research through an online survey and user interactions, paired with competitive analysis across grocery management apps.
            </p>

            {/* Primary & Competitive Research */}
            <div className="gr-cards-2col">
              <div className="gr-card-dark">
                <span className="gr-num-badge">01</span>
                <h4 className="gr-card-title">Primary Research</h4>
                <ul className="gr-bullet-list gr-mt-xs">
                  <li><strong>92 survey responses</strong> across different grocery-shopping behaviours.</li>
                  <li>Explored shopping frequency, price comparison habits, grocery tracking and household coordination.</li>
                  <li>Identified recurring challenges around app switching, forgotten items and food wastage.</li>
                </ul>
              </div>

              <div className="gr-card-dark">
                <span className="gr-num-badge">02</span>
                <h4 className="gr-card-title">Competitive Analysis</h4>
                <p className="gr-card-desc">
                  Studied existing grocery management applications to understand their strengths, limitations and opportunities across Indian rapid-commerce ecosystems.
                </p>
                <div className="gr-competitor-grid">
                  <div className="gr-competitor-pill">
                    <span className="gr-competitor-name">KitchenPal</span>
                    <span className="gr-competitor-note">Pantry tracking focus</span>
                  </div>
                  <div className="gr-competitor-pill">
                    <span className="gr-competitor-name">Out of Milk</span>
                    <span className="gr-competitor-note">Basic shopping lists</span>
                  </div>
                  <div className="gr-competitor-pill">
                    <span className="gr-competitor-name">AnyList</span>
                    <span className="gr-competitor-note">List sharing &amp; recipes</span>
                  </div>
                  <div className="gr-competitor-pill">
                    <span className="gr-competitor-name">Listonic</span>
                    <span className="gr-competitor-note">Quick list entry</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Research Findings Stats */}
            <h3 className="gr-subsection-heading">KEY RESEARCH <span className="highlight-maroon">FINDINGS</span> (N = 92)</h3>
            <div className="gr-cards-5col">
              <div className="gr-stat-card">
                <span className="gr-stat-num">85%</span>
                <p className="gr-card-desc">Compare prices across different grocery applications.</p>
              </div>
              <div className="gr-stat-card">
                <span className="gr-stat-num">70%</span>
                <p className="gr-card-desc">Forget grocery items while shopping.</p>
              </div>
              <div className="gr-stat-card">
                <span className="gr-stat-num">75%</span>
                <p className="gr-card-desc">Feel confused when navigating multiple grocery platforms.</p>
              </div>
              <div className="gr-stat-card">
                <span className="gr-stat-num">65%</span>
                <p className="gr-card-desc">Experience food wastage due to inefficient grocery management.</p>
              </div>
              <div className="gr-stat-card">
                <span className="gr-stat-num">90%</span>
                <p className="gr-card-desc">Prefer having grocery management features within a single application.</p>
              </div>
            </div>

            {/* What Research Revealed */}
            <h3 className="gr-subsection-heading">WHAT THE RESEARCH <span className="highlight-maroon">REVEALED</span></h3>
            <div className="gr-cards-5col">
              <div className="gr-card">
                <span className="gr-num-badge">01</span>
                <h4 className="gr-card-title">Fragmented Shopping</h4>
                <p className="gr-card-desc">Users switch between different platforms to compare prices and find suitable products.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">02</span>
                <h4 className="gr-card-title">Forgotten Essentials</h4>
                <p className="gr-card-desc">Without a reliable tracking system, users frequently forget items during shopping.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">03</span>
                <h4 className="gr-card-title">Household Coordination</h4>
                <p className="gr-card-desc">Managing grocery requirements across family members can become repetitive and disorganized.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">04</span>
                <h4 className="gr-card-title">Food Wastage</h4>
                <p className="gr-card-desc">Poor visibility of existing groceries and expiry dates contributes to unnecessary waste.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">05</span>
                <h4 className="gr-card-title">Decision Fatigue</h4>
                <p className="gr-card-desc">Too many platforms, prices and choices make everyday grocery decisions more complicated.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 05 USERS & PERSONAS ================= */}
        <section id="section-05" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">05 USERS &amp; PERSONAS</div>

            <h3 className="gr-col-heading">USERS &amp; <span className="highlight-maroon">PERSONAS</span></h3>
            <h4 className="gr-headline-sub">Different households. Similar frustrations.</h4>
            <p className="gr-text gr-mb-lg">
              The project considered three primary grocery-shopping contexts, each seeking a simpler way to manage groceries without constantly switching between tools.
            </p>

            {/* 3 User Contexts */}
            <div className="gr-cards-3col">
              <div className="gr-card">
                <span className="gr-pill-badge">CONTEXT 01</span>
                <h4 className="gr-card-title">Household Users</h4>
                <p className="gr-card-desc">Manage shared grocery requirements and coordinate purchases with family members.</p>
              </div>
              <div className="gr-card">
                <span className="gr-pill-badge">CONTEXT 02</span>
                <h4 className="gr-card-title">Hostel / PG Residents</h4>
                <p className="gr-card-desc">Manage limited budgets, essential purchases and smaller grocery quantities.</p>
              </div>
              <div className="gr-card">
                <span className="gr-pill-badge">CONTEXT 03</span>
                <h4 className="gr-card-title">Solo Shoppers</h4>
                <p className="gr-card-desc">Handle grocery planning, spending and expiry tracking independently.</p>
              </div>
            </div>

            {/* Project Personas from Jury Documentation */}
            <h3 className="gr-subsection-heading">PRIMARY <span className="highlight-maroon">PERSONAS</span></h3>
            <div className="gr-cards-2col">
              <div className="gr-persona-card">
                <span className="gr-pill-badge">HOUSEHOLD PERSONA</span>
                <h4 className="gr-card-title">Shanaya · 22 · College Student · Nagpur</h4>
                <p className="gr-text" style={{ marginBottom: 0 }}>
                  College student living with parents, managing studies and home responsibilities. Orders frequently across apps and needs shared visibility.
                </p>
                <div className="gr-editorial-grid gr-2col gr-mt-sm">
                  <div>
                    <span className="gr-persona-meta">Goals</span>
                    <ul className="gr-bullet-list gr-mt-xs">
                      <li>Manage groceries for family</li>
                      <li>Reduce wastage &amp; save time</li>
                    </ul>
                  </div>
                  <div>
                    <span className="gr-persona-meta">Pain Points</span>
                    <ul className="gr-bullet-list gr-mt-xs">
                      <li>Expired food &amp; duplicates</li>
                      <li>No shared household system</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="gr-persona-card">
                <span className="gr-pill-badge">SOLO SHOPPER PERSONA</span>
                <h4 className="gr-card-title">Nitin · 34 · IT Professional · Bangalore</h4>
                <p className="gr-text" style={{ marginBottom: 0 }}>
                  Lives alone with a busy work schedule. Often orders impulsively at the last minute without tracking inventory or spending.
                </p>
                <div className="gr-editorial-grid gr-2col gr-mt-sm">
                  <div>
                    <span className="gr-persona-meta">Goals</span>
                    <ul className="gr-bullet-list gr-mt-xs">
                      <li>Track grocery spending</li>
                      <li>Avoid last-minute orders</li>
                    </ul>
                  </div>
                  <div>
                    <span className="gr-persona-meta">Pain Points</span>
                    <ul className="gr-bullet-list gr-mt-xs">
                      <li>Overspending across apps</li>
                      <li>Food wastage &amp; forgetting items</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 06 DESIGN OPPORTUNITY ================= */}
        <section id="section-06" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">06 DESIGN OPPORTUNITY</div>

            <h3 className="gr-col-heading">DESIGN <span className="highlight-maroon">OPPORTUNITY</span></h3>
            <h4 className="gr-headline-sub">From multiple grocery apps to one organized experience.</h4>
            <p className="gr-text gr-mb-lg">
              The research highlighted an opportunity to bring everyday grocery tasks together through a single platform focused on five core pillars:
            </p>

            <div className="gr-cards-5col">
              <div className="gr-card-dark">
                <span className="gr-pill-green">COMPARE</span>
                <p className="gr-card-desc gr-mt-xs">Find better prices across platforms.</p>
              </div>
              <div className="gr-card-dark">
                <span className="gr-pill-green">ORGANIZE</span>
                <p className="gr-card-desc gr-mt-xs">Maintain structured grocery lists.</p>
              </div>
              <div className="gr-card-dark">
                <span className="gr-pill-green">SHARE</span>
                <p className="gr-card-desc gr-mt-xs">Coordinate shopping with family members.</p>
              </div>
              <div className="gr-card-dark">
                <span className="gr-pill-green">TRACK</span>
                <p className="gr-card-desc gr-mt-xs">Monitor groceries, availability and expiry dates.</p>
              </div>
              <div className="gr-card-dark">
                <span className="gr-pill-green">MANAGE</span>
                <p className="gr-card-desc gr-mt-xs">Keep grocery spending within budget.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 07 INFORMATION ARCHITECTURE ================= */}
        <section id="section-07" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">07 INFORMATION ARCHITECTURE</div>

            <h3 className="gr-col-heading">INFORMATION <span className="highlight-maroon">ARCHITECTURE</span></h3>
            <h4 className="gr-headline-sub">Everything needed to manage groceries in one place.</h4>
            <p className="gr-text gr-mb-lg">
              The application was structured around the primary tasks users perform before, during and after shopping.
            </p>

            <div className="gr-cards-3col">
              <div className="gr-card-dark">
                <span className="gr-num-badge">01</span>
                <h4 className="gr-card-title">Home</h4>
                <p className="gr-card-desc">A central overview of grocery lists, important updates and quick actions.</p>
              </div>
              <div className="gr-card-dark">
                <span className="gr-num-badge">02</span>
                <h4 className="gr-card-title">My Lists</h4>
                <p className="gr-card-desc">Create, organize and manage grocery lists.</p>
              </div>
              <div className="gr-card-dark">
                <span className="gr-num-badge">03</span>
                <h4 className="gr-card-title">Price Comparison</h4>
                <p className="gr-card-desc">Compare product prices across supported grocery platforms.</p>
              </div>
              <div className="gr-card-dark">
                <span className="gr-num-badge">04</span>
                <h4 className="gr-card-title">Shared Lists</h4>
                <p className="gr-card-desc">Coordinate grocery requirements with family members.</p>
              </div>
              <div className="gr-card-dark">
                <span className="gr-num-badge">05</span>
                <h4 className="gr-card-title">Pantry &amp; Expiry</h4>
                <p className="gr-card-desc">Keep track of available groceries and upcoming expiry dates.</p>
              </div>
              <div className="gr-card-dark">
                <span className="gr-num-badge">06</span>
                <h4 className="gr-card-title">Budget &amp; Tracking</h4>
                <p className="gr-card-desc">Monitor grocery expenses and manage spending.</p>
              </div>
            </div>

            {/* Sitemap Visual */}
            <div className="gr-visual-frame">
              <div className="gr-visual-header">
                <span className="gr-visual-tag">APP SITEMAP</span>
                <span className="gr-visual-sub">Complete navigation &amp; task structure from Groceria Figma documentation</span>
              </div>
              <div className="gr-visual-img-wrap">
                <img
                  src="/gr_assets/gr_ia_diagram.png"
                  alt="Groceria Information Architecture Sitemap Diagram"
                  className="gr-visual-img gr-hd-image"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 08 KEY USER FLOW ================= */}
        <section id="section-08" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">08 KEY USER FLOW</div>

            <h3 className="gr-col-heading">KEY USER <span className="highlight-maroon">FLOW</span></h3>
            <h4 className="gr-headline-sub">Add → Compare → Decide → Organize → Shop</h4>

            <div className="gr-flow-card gr-mt-lg">
              <div className="gr-flow-steps-grid">
                <div className="gr-flow-box">
                  <span className="gr-flow-num">01</span>
                  <span className="gr-flow-name">Add Items</span>
                </div>
                <span className="gr-flow-arrow">→</span>
                <div className="gr-flow-box">
                  <span className="gr-flow-num">02</span>
                  <span className="gr-flow-name">Compare Prices</span>
                </div>
                <span className="gr-flow-arrow">→</span>
                <div className="gr-flow-box">
                  <span className="gr-flow-num">03</span>
                  <span className="gr-flow-name">Make a Decision</span>
                </div>
                <span className="gr-flow-arrow">→</span>
                <div className="gr-flow-box">
                  <span className="gr-flow-num">04</span>
                  <span className="gr-flow-name">Organize List</span>
                </div>
                <span className="gr-flow-arrow">→</span>
                <div className="gr-flow-box gr-flow-box-accent">
                  <span className="gr-flow-num">05</span>
                  <span className="gr-flow-name">Manage Purchases</span>
                </div>
              </div>
            </div>

            {/* Full Task Flow Visual */}
            <div className="gr-visual-frame">
              <div className="gr-visual-header">
                <span className="gr-visual-tag">TASK FLOW DIAGRAM</span>
                <span className="gr-visual-sub">End-to-end flow from onboarding and price comparison to external checkout</span>
              </div>
              <div className="gr-visual-img-wrap">
                <img
                  src="/gr_assets/gr_task_flow.png"
                  alt="Groceria Task Flow Diagram"
                  className="gr-visual-img gr-hd-image"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 09 WIREFRAMES ================= */}
        <section id="section-09" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">09 WIREFRAMES</div>

            <h3 className="gr-col-heading">EARLY <span className="highlight-maroon">WIREFRAMES</span></h3>
            <h4 className="gr-headline-sub">Mid-fidelity exploration of core shopping flows.</h4>
            <p className="gr-text gr-mb-lg">
              Before applying brand styling, low and mid-fidelity screens structured the login experience, quick price comparison entry point, search suggestions, comparison tables, price alerts and shared list selection.
            </p>

            <div className="gr-visual-frame">
              <div className="gr-visual-header">
                <span className="gr-visual-tag">MID-FIDELITY WIREFRAMES</span>
                <span className="gr-visual-sub">Login · Home Quick Compare · Search · Results · Price Comparison · Select List</span>
              </div>
              <div className="gr-visual-img-wrap">
                <img
                  src="/gr_assets/gr_wireframes.png"
                  alt="Groceria Mid-Fidelity Wireframes"
                  className="gr-visual-img gr-hd-image"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 10 DESIGN FOCUS ================= */}
        <section id="section-10" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">10 DESIGN FOCUS</div>

            <h3 className="gr-col-heading">DESIGN <span className="highlight-maroon">FOCUS</span></h3>
            <h4 className="gr-headline-sub">Simplifying decisions, one interaction at a time.</h4>

            <div className="gr-cards-3col gr-mt-lg">
              <div className="gr-card">
                <span className="gr-num-badge">01</span>
                <h4 className="gr-card-title">Price Comparison</h4>
                <p className="gr-card-desc">Bring product pricing from multiple grocery platforms into one comparable view, reducing the need to switch between applications.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">02</span>
                <h4 className="gr-card-title">Smart Grocery Lists</h4>
                <p className="gr-card-desc">Make it easier to add, organize and manage everyday grocery requirements.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">03</span>
                <h4 className="gr-card-title">Shared Family Lists</h4>
                <p className="gr-card-desc">Allow household members to coordinate grocery needs through a common list.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">04</span>
                <h4 className="gr-card-title">Expiry Alerts</h4>
                <p className="gr-card-desc">Help users stay aware of products approaching their expiry dates.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">05</span>
                <h4 className="gr-card-title">Unavailable Items</h4>
                <p className="gr-card-desc">Provide clearer handling of products that are unavailable on a selected platform.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">06</span>
                <h4 className="gr-card-title">Budget Tracking</h4>
                <p className="gr-card-desc">Help users monitor grocery expenses and make more informed purchasing decisions.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 11 VISUAL DIRECTION & UI KIT ================= */}
        <section id="section-11" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">11 VISUAL DIRECTION &amp; DESIGN SYSTEM</div>

            <h3 className="gr-col-heading">VISUAL <span className="highlight-maroon">DIRECTION</span></h3>
            <h4 className="gr-headline-sub">Clean, intuitive and easy to navigate.</h4>
            <p className="gr-text gr-mb-lg">
              The interface was designed to make everyday grocery management feel organized rather than overwhelming, balancing clarity with organic freshness.
            </p>

            {/* Design Principles & Official Logo */}
            <div className="gr-cards-2col">
              <div className="gr-card-dark">
                <span className="gr-pill-badge">DESIGN PRINCIPLES</span>
                <ul className="gr-bullet-list gr-mt-sm">
                  <li>Clear visual hierarchy.</li>
                  <li>Minimal and intuitive layouts.</li>
                  <li>Easy-to-scan product information.</li>
                  <li>Consistent components and spacing.</li>
                  <li>Accessible text and interaction states.</li>
                  <li>Clear pricing and product comparisons.</li>
                </ul>
              </div>

              <div className="gr-card-dark">
                <span className="gr-pill-green">BRAND IDENTITY</span>
                <div className="gr-logo-card" style={{ marginTop: '0.5rem', padding: '1.25rem', border: 'none', background: 'rgba(255,255,255,0.03)' }}>
                  <div className="gr-logo-box">
                    <img src="/gr_assets/gr_logo.png" alt="Groceria Logo Mark" className="gr-logo-img" />
                  </div>
                  <div>
                    <h4 className="gr-card-title">Structured “G” + Organic Leaves</h4>
                    <p className="gr-card-desc gr-mt-xs">
                      The logo blends a structured “G” with organic leaf shapes, reflecting the balance between technology and everyday grocery needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Color Palette & Poppins Typography Callouts */}
            <div className="gr-zoom-callouts-grid">
              <div className="gr-zoom-card">
                <div className="gr-zoom-card-header">
                  <span className="gr-pill-badge">COLOUR PALETTE</span>
                  <span className="gr-visual-sub">Hover to zoom</span>
                </div>
                <div className="gr-zoom-img-container">
                  <img
                    src="/gr_assets/gr_color_palette.png"
                    alt="Groceria Color Palette (#0E4325, #FFD600, #57E102, #FEFEFE, #E7EFDA, #333333, #D92200)"
                    className="gr-zoom-img gr-hd-image"
                  />
                </div>
                <p className="gr-card-desc">
                  <strong>#0E4325</strong> Primary Forest Green · <strong>#FFD600</strong> Secondary Yellow · <strong>#57E102</strong> Accent Lime · <strong>#FEFEFE</strong> Background · <strong>#E7EFDA</strong> UI Tint · <strong>#333333</strong> Text · <strong>#D92200</strong> Error.
                </p>
              </div>

              <div className="gr-zoom-card">
                <div className="gr-zoom-card-header">
                  <span className="gr-pill-badge">TYPOGRAPHY &amp; ICONOGRAPHY</span>
                  <span className="gr-visual-sub">Hover to zoom</span>
                </div>
                <div className="gr-zoom-img-container">
                  <img
                    src="/gr_assets/gr_typography.png"
                    alt="Groceria Poppins Typeface Hierarchy and Custom Icons"
                    className="gr-zoom-img gr-hd-image"
                  />
                </div>
                <p className="gr-card-desc">
                  <strong>Poppins</strong> (Regular, Medium, Semibold) with clear mobile hierarchy: Heading 32px, Title 24px, Body 16px, Caption 12px, paired with custom stroke icons.
                </p>
              </div>
            </div>

            {/* Component Library */}
            <div className="gr-visual-frame">
              <div className="gr-visual-header">
                <span className="gr-visual-tag">COMPONENT LIBRARY</span>
                <span className="gr-visual-sub">Input bars, CTA buttons, product &amp; saving insight cards, size chips, steppers &amp; checkboxes</span>
              </div>
              <div className="gr-visual-img-wrap">
                <img
                  src="/gr_assets/gr_components.png"
                  alt="Groceria Figma Component Library"
                  className="gr-visual-img gr-hd-image"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 12 FINAL UI & PRICE COMPARISON ================= */}
        <section id="section-12" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">12 FINAL UI &amp; HIGH-FIDELITY EXPERIENCE</div>

            <div className="gr-proto-header">
              <div>
                <h3 className="gr-col-heading gr-mb-sm">INTRODUCING <span className="highlight-maroon">GROCERIA</span></h3>
                <p className="gr-text">
                  A unified grocery management experience that brings shopping lists, price comparison, household coordination and grocery tracking together.
                </p>
              </div>

              <a
                href={figmaProtoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gr-proto-external-btn"
              >
                Open Fullscreen Prototype ↗
              </a>
            </div>

            {/* 6 Key Features */}
            <div className="gr-cards-3col">
              <div className="gr-card">
                <span className="gr-num-badge">01</span>
                <h4 className="gr-card-title">Smart Lists</h4>
                <p className="gr-card-desc">Organize grocery requirements in a structured and easy-to-manage format.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">02</span>
                <h4 className="gr-card-title">Price Comparison</h4>
                <p className="gr-card-desc">Compare prices across platforms to make informed purchasing decisions.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">03</span>
                <h4 className="gr-card-title">Shared Shopping</h4>
                <p className="gr-card-desc">Coordinate grocery lists and requirements with household members.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">04</span>
                <h4 className="gr-card-title">Expiry Management</h4>
                <p className="gr-card-desc">Keep track of groceries and identify products approaching expiry.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">05</span>
                <h4 className="gr-card-title">Product Availability</h4>
                <p className="gr-card-desc">Handle unavailable products more clearly during the shopping process.</p>
              </div>
              <div className="gr-card">
                <span className="gr-num-badge">06</span>
                <h4 className="gr-card-title">Budget Management</h4>
                <p className="gr-card-desc">Keep track of spending and make more conscious grocery decisions.</p>
              </div>
            </div>

            {/* PRIMARY FEATURE SHOWCASE: PRICE COMPARISON */}
            <div className="gr-spotlight-card">
              <span className="gr-pill-green">PRIMARY FEATURE SHOWCASE</span>
              <h3 className="gr-headline-sub gr-mt-sm" style={{ color: '#ffffff' }}>
                Multi-Platform <span className="highlight-groceria">Price Comparison</span>
              </h3>
              <p className="gr-text" style={{ maxWidth: '820px' }}>
                Users search for an item once, view live results across Blinkit, Swiggy Instamart, BigBasket, DMart and JioMart side by side, switch pack sizes (`1 kg`, `500 g`, `3 piece`), spot the cheapest option immediately, and add directly to a list or cart without switching apps.
              </p>

              <div className="gr-screens-4col">
                <div className="gr-phone-card">
                  <div className="gr-phone-bezel">
                    <img src="/gr_assets/screens/screen_11_search.png" alt="Smart Search & Suggestions" className="gr-phone-screen gr-hd-image" />
                  </div>
                  <h4 className="gr-phone-caption-title">01 · Search &amp; Suggestions</h4>
                  <p className="gr-phone-caption-desc">Recent searches and quick suggested essentials</p>
                </div>

                <div className="gr-phone-card">
                  <div className="gr-phone-bezel">
                    <img src="/gr_assets/screens/screen_16_compare_results.png" alt="Multi-Platform Comparison Results" className="gr-phone-screen gr-hd-image" />
                  </div>
                  <h4 className="gr-phone-caption-title">02 · Cross-App Results</h4>
                  <p className="gr-phone-caption-desc">Comparing across Blinkit, Swiggy, BigBasket, DMart &amp; JioMart</p>
                </div>

                <div className="gr-phone-card">
                  <div className="gr-phone-bezel">
                    <img src="/gr_assets/screens/screen_42_compare_sheet.png" alt="Price Comparison Bottom Sheet" className="gr-phone-screen gr-hd-image" />
                  </div>
                  <h4 className="gr-phone-caption-title">03 · Instant Price Sheet</h4>
                  <p className="gr-phone-caption-desc">Pack-size selection with cheapest platform badge</p>
                </div>

                <div className="gr-phone-card">
                  <div className="gr-phone-bezel">
                    <img src="/gr_assets/screens/screen_20_cart.png" alt="Cart & Savings Checkout" className="gr-phone-screen gr-hd-image" />
                  </div>
                  <h4 className="gr-phone-caption-title">04 · Cart &amp; Savings</h4>
                  <p className="gr-phone-caption-desc">Platform-wise checkout with savings summary</p>
                </div>
              </div>
            </div>

            {/* CORE MOBILE SCREENS SHOWCASE */}
            <h3 className="gr-subsection-heading">CORE <span className="highlight-maroon">MOBILE SCREENS</span></h3>
            <div className="gr-screens-3col">
              <div className="gr-phone-card">
                <div className="gr-phone-bezel">
                  <img src="/gr_assets/screens/screen_05_home.png" alt="Groceria Home Dashboard" className="gr-phone-screen gr-hd-image" />
                </div>
                <h4 className="gr-phone-caption-title">Home Dashboard</h4>
                <p className="gr-phone-caption-desc">Quick actions, recent lists and weekly savings CTA</p>
              </div>

              <div className="gr-phone-card">
                <div className="gr-phone-bezel">
                  <img src="/gr_assets/screens/screen_22_lists.png" alt="Grocery Lists & Shared Family Collaborations" className="gr-phone-screen gr-hd-image" />
                </div>
                <h4 className="gr-phone-caption-title">Smart &amp; Shared Lists</h4>
                <p className="gr-phone-caption-desc">Personal lists alongside household &amp; group collaborations</p>
              </div>

              <div className="gr-phone-card">
                <div className="gr-phone-bezel">
                  <img src="/gr_assets/screens/screen_26_invite.png" alt="Shared List Empty State & Member Invite" className="gr-phone-screen gr-hd-image" />
                </div>
                <h4 className="gr-phone-caption-title">Shared List Onboarding</h4>
                <p className="gr-phone-caption-desc">Clear empty-state invite flow added after testing</p>
              </div>

              <div className="gr-phone-card">
                <div className="gr-phone-bezel">
                  <img src="/gr_assets/screens/screen_02_onboard_track.png" alt="Pantry Tracking & Weekly Meal Plan" className="gr-phone-screen gr-hd-image" />
                </div>
                <h4 className="gr-phone-caption-title">Pantry &amp; Expiry Tracking</h4>
                <p className="gr-phone-caption-desc">Visual stock status, meal plan &amp; expiry indicators</p>
              </div>

              <div className="gr-phone-card">
                <div className="gr-phone-bezel">
                  <img src="/gr_assets/screens/screen_40_budget_savings.png" alt="Budget & Platform Savings Breakdown" className="gr-phone-screen gr-hd-image" />
                </div>
                <h4 className="gr-phone-caption-title">Budget &amp; Savings Insights</h4>
                <p className="gr-phone-caption-desc">Total savings tracked across Blinkit, BigBasket, Swiggy &amp; JioMart</p>
              </div>

              <div className="gr-phone-card">
                <div className="gr-phone-bezel">
                  <img src="/gr_assets/screens/screen_01_login.png" alt="Groceria Login Screen" className="gr-phone-screen gr-hd-image" />
                </div>
                <h4 className="gr-phone-caption-title">Onboarding &amp; Access</h4>
                <p className="gr-phone-caption-desc">Quick sign-in with email, Google or Apple</p>
              </div>
            </div>

            {/* Interactive Figma Prototype */}
            <h3 className="gr-subsection-heading">INTERACTIVE <span className="highlight-maroon">PROTOTYPE</span></h3>
            <div className="gr-proto-wrapper">
              <iframe
                title="Groceria Mobile App Interactive Prototype"
                className="gr-proto-iframe"
                src={figmaEmbedUrl}
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 13 USER TESTING ================= */}
        <section id="section-13" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">13 USER TESTING</div>

            <h3 className="gr-col-heading">USER <span className="highlight-maroon">TESTING</span></h3>
            <h4 className="gr-headline-sub">Testing the experience with real shopping contexts.</h4>
            <p className="gr-text gr-mb-lg">
              Moderated think-aloud usability testing was conducted with five participants across different grocery-management behaviours: <strong>2 household users</strong> (Female 20, Male 54), <strong>2 hostel / PG users</strong> (Female 20, Male 26), and <strong>1 solo-living user</strong> (Female 23).
            </p>

            {/* Objective & Evaluation Areas */}
            <div className="gr-cards-2col">
              <div className="gr-card-dark">
                <span className="gr-pill-badge">TESTING OBJECTIVE</span>
                <p className="gr-card-desc gr-mt-xs">
                  Understand whether users could navigate the grocery-management experience, compare products and complete essential shopping-list tasks without unnecessary confusion.
                </p>
              </div>

              <div className="gr-card-dark">
                <span className="gr-pill-badge">KEY AREAS OF EVALUATION</span>
                <ul className="gr-bullet-list gr-mt-xs">
                  <li>Ease of creating and managing grocery lists.</li>
                  <li>Clarity of the price-comparison interface.</li>
                  <li>Understanding of product information and availability.</li>
                  <li>Ease of navigating between key features.</li>
                  <li>Overall simplicity of the shopping-management experience.</li>
                </ul>
              </div>
            </div>

            {/* Documented Task Results Table */}
            <h3 className="gr-subsection-heading">DOCUMENTED TASK <span className="highlight-maroon">RESULTS</span></h3>
            <div className="gr-table-wrap">
              <table className="gr-table">
                <thead>
                  <tr>
                    <th>Task</th>
                    <th>Priority</th>
                    <th>Success Rate</th>
                    <th>Avg. Time Taken</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Add banana (4 pieces) to cart</td>
                    <td>High</td>
                    <td><strong className="highlight-groceria">100%</strong></td>
                    <td>60s</td>
                  </tr>
                  <tr>
                    <td>Add items to the list</td>
                    <td>High</td>
                    <td><strong>80%</strong></td>
                    <td>70s</td>
                  </tr>
                  <tr>
                    <td>Make a “shared list”</td>
                    <td>Medium</td>
                    <td><strong>80%</strong></td>
                    <td>45s</td>
                  </tr>
                  <tr>
                    <td>Check budget insights</td>
                    <td>Low</td>
                    <td><strong className="highlight-groceria">100%</strong></td>
                    <td>30s</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Documented Observations & Actions Taken */}
            <h3 className="gr-subsection-heading">OBSERVATIONS &amp; <span className="highlight-maroon">ITERATIONS</span></h3>
            <div className="gr-cards-2col">
              <div className="gr-card-dark">
                <span className="gr-num-badge">01</span>
                <h4 className="gr-card-title">Unclear Empty List State</h4>
                <p className="gr-card-desc"><strong>Observation:</strong> Newly created list screens felt empty and unclear; users didn’t know what to do next.</p>
                <p className="gr-card-desc gr-mt-xs"><strong>Action Taken:</strong> Added an empty state message with illustration and clear call to action.</p>
              </div>

              <div className="gr-card-dark">
                <span className="gr-num-badge">02</span>
                <h4 className="gr-card-title">Immediate Quantity Selection</h4>
                <p className="gr-card-desc"><strong>Observation:</strong> Users expected to select quantity immediately after clicking “Add to Cart”.</p>
                <p className="gr-card-desc gr-mt-xs"><strong>Action Taken:</strong> Added a quantity selector popup at the moment of adding to cart to align with user mental models.</p>
              </div>

              <div className="gr-card-dark">
                <span className="gr-num-badge">03</span>
                <h4 className="gr-card-title">Finding Savings &amp; Budget Insights</h4>
                <p className="gr-card-desc"><strong>Observation:</strong> Users struggled to locate savings and budget insights.</p>
                <p className="gr-card-desc gr-mt-xs"><strong>Action Taken:</strong> Enhanced visibility through a home screen Saving Insight card and clearer “View Insights” CTA.</p>
              </div>

              <div className="gr-card-dark">
                <span className="gr-num-badge">04</span>
                <h4 className="gr-card-title">Card Tap Targets</h4>
                <p className="gr-card-desc"><strong>Observation:</strong> Users attempted to click entire product cards, but only buttons were interactive.</p>
                <p className="gr-card-desc gr-mt-xs"><strong>Action Taken:</strong> Made entire product containers clickable to improve interaction realism.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 14 THE EXPERIENCE ================= */}
        <section id="section-14" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">14 THE EXPERIENCE</div>

            <h3 className="gr-col-heading">THE <span className="highlight-maroon">EXPERIENCE</span></h3>
            <h4 className="gr-headline-sub">Less switching. Less confusion. Better grocery decisions.</h4>

            <div className="gr-text-block gr-mb-xl">
              <p className="gr-text">
                Groceria brings everyday grocery-management tasks into one organized experience.
              </p>
              <p className="gr-text">
                By combining price comparison, list management, household coordination and tracking, it reduces the mental effort involved in planning and managing groceries.
              </p>
            </div>

            <div className="gr-experience-showcase">
              <img
                src="/gr_assets/gr_logo_experience.png"
                alt="Groceria Hand-Held Mobile Experience Showcase"
                className="gr-showcase-img gr-hd-image"
              />
            </div>
          </div>
        </section>

        <div className="gr-divider" />

        {/* ================= 15 OUTCOME & REFLECTION ================= */}
        <section id="section-15" className="gr-section">
          <div className="gr-container">
            <div className="gr-section-tag">15 OUTCOME &amp; REFLECTION</div>

            <div className="gr-editorial-grid gr-2col">
              <div className="gr-editorial-col">
                <h3 className="gr-col-heading">THE <span className="highlight-maroon">OUTCOME</span></h3>
                <p className="gr-text">
                  A smart grocery management application designed to simplify everyday shopping decisions through a <strong>unified, user-centered experience</strong>.
                </p>
                <p className="gr-text">
                  The project demonstrates how research insights can translate into practical product features and intuitive mobile interactions.
                </p>
              </div>

              <div className="gr-editorial-col">
                <h3 className="gr-col-heading">WHAT I <span className="highlight-maroon">LEARNED</span></h3>
                <p className="gr-text">
                  Groceria helped me understand that good product design is not always about adding more features. It is about identifying the unnecessary effort users experience and finding ways to remove it.
                </p>
                <p className="gr-text">
                  One of my biggest learnings was understanding how small everyday frustrations, when combined, can create a much larger usability problem.
                </p>
                <p className="gr-text">
                  The project strengthened my approach to user research, interaction design and building digital experiences that balance functionality with simplicity.
                </p>
              </div>
            </div>

            {/* Explore the Full Project */}
            <div className="gr-explore-box">
              <div>
                <h3 className="gr-col-heading gr-mb-sm">EXPLORE THE FULL <span className="highlight-maroon">PROJECT</span></h3>
                <p className="gr-text" style={{ marginBottom: 0 }}>
                  View the complete research process, design explorations, wireframes and prototype.
                </p>
              </div>

              <div className="gr-explore-actions">
                <a
                  href={figmaProtoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gr-proto-external-btn"
                >
                  Open Figma Prototype ↗
                </a>
                <span className="gr-proto-secondary-btn">
                  Behance Case Study (Coming Soon)
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
