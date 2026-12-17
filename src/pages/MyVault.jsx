import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import './MyVault.css'

export default function MyVault() {
  const [activeSection, setActiveSection] = useState('01')
  const [activeCard, setActiveCard] = useState(0)
  const [isShuffling, setIsShuffling] = useState(false)
  const [isDeckPaused, setIsDeckPaused] = useState(false)
  const shuffleTimerRef = useRef(null)

  const deckImages = [
    { src: '/mv_assets/deck/deck_1.jpg', alt: 'Digital continuity interface and encrypted wall', pos: 'center' },
    { src: '/mv_assets/deck/deck_2.jpg', alt: 'User reviewing digital footprint and account data on mobile', pos: 'center' },
    { src: '/mv_assets/deck/deck_3.png', alt: 'Digital security and access control selector', pos: '45% center' },
    { src: '/mv_assets/deck/deck_4.jpg', alt: 'Digital identity and personal data privacy portrait', pos: 'center 25%' },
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

  const liveProtoUrl = 'https://myvaultuedp5.vercel.app/'

  const sectionsList = [
    { id: 'section-01', num: '01', title: 'Project Intro' },
    { id: 'section-02', num: '02', title: 'Brief & Scope' },
    { id: 'section-03', num: '03', title: 'The Problem' },
    { id: 'section-04', num: '04', title: 'Research & Findings' },
    { id: 'section-05', num: '05', title: 'Users & Personas' },
    { id: 'section-06', num: '06', title: 'Opportunity & Concepts' },
    { id: 'section-07', num: '07', title: 'Information Architecture' },
    { id: 'section-08', num: '08', title: 'Key User Flow' },
    { id: 'section-09', num: '09', title: 'Design Focus' },
    { id: 'section-10', num: '10', title: 'User Testing: Round 1' },
    { id: 'section-11', num: '11', title: 'Visual Identity' },
    { id: 'section-12', num: '12', title: 'Final UI & Prototype' },
    { id: 'section-13', num: '13', title: 'User Testing: Round 2' },
    { id: 'section-14', num: '14', title: 'The Experience' },
    { id: 'section-15', num: '15', title: 'Outcome & Reflection' },
  ]

  return (
    <div className="mv-page">
      <Header />

      <main className="mv-main">
        {/* Top Navigation Back Link */}
        <div className="mv-back-container">
          <Link to="/work" className="mv-back-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to Work
          </Link>
        </div>

        {/* Cover Hero Header Section */}
        <section className="mv-cover-section">
          <div className="mv-container mv-cover-container">
            <h1 className="mv-giant-cover-title">
              My <span className="highlight-maroon">Vault</span>
            </h1>

            <div className="mv-cover-split">
              {/* Left Side: Autoplaying Hand-Shuffled Photo Deck */}
              <div className="mv-cover-deck-col">
                <div
                  className="mv-photo-deck"
                  onMouseEnter={() => setIsDeckPaused(true)}
                  onMouseLeave={() => setIsDeckPaused(false)}
                  onClick={triggerShuffle}
                  role="button"
                  tabIndex={0}
                  aria-label="Shuffle My Vault continuity and privacy photos"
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
                      <div key={img.src} className={`mv-deck-card ${stateClass}`}>
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="mv-deck-img"
                          style={{ objectPosition: img.pos }}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Right Side: Table of Contents Index Menu */}
              <div className="mv-index-menu-wrapper">
                <div className="mv-index-menu-line" />
                <div className="mv-index-menu">
                  {sectionsList.map((sec) => (
                    <button
                      key={sec.num}
                      className={`mv-index-item ${activeSection === sec.num ? 'active' : ''}`}
                      onClick={() => scrollToSection(sec.id, sec.num)}
                    >
                      <span className="mv-index-title">{sec.title}</span>
                      <span className="mv-index-num">{sec.num}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 01 PROJECT INTRO ================= */}
        <section id="section-01" className="mv-section mv-intro-section">
          <div className="mv-container">
            <div className="mv-section-tag">01 PROJECT INTRO</div>

            <h2 className="mv-hero-title">
              MY <span className="highlight-maroon">VAULT</span>
            </h2>

            <h3 className="mv-hero-subtitle">
              Digital continuity, access &amp; control
            </h3>

            <p className="mv-hero-desc">
              A centralized digital hub that helps people organize their digital lives, manage privacy preferences, and decide what information can be accessed by trusted individuals in the future.
            </p>

            {/* Meta Grid */}
            <div className="mv-meta-grid">
              <div className="mv-meta-item">
                <span className="mv-meta-label">ROLE</span>
                <span className="mv-meta-val">UX/UI Designer</span>
              </div>
              <div className="mv-meta-item">
                <span className="mv-meta-label">PLATFORM</span>
                <span className="mv-meta-val">Web Application / Dashboard</span>
              </div>
              <div className="mv-meta-item">
                <span className="mv-meta-label">PROJECT TYPE</span>
                <span className="mv-meta-val">Academic UX/UI Project · UEDP-5</span>
              </div>
              <div className="mv-meta-item">
                <span className="mv-meta-label">DURATION</span>
                <span className="mv-meta-val">Semester 7 Project</span>
              </div>
            </div>

            {/* Top Hero Banner Image */}
            <div className="mv-hero-banner-horizontal">
              <img
                src="/my-vault.jpg"
                alt="My Vault Digital Continuity Dashboard Overview"
                className="mv-hero-img-horizontal mv-hd-image"
              />
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 02 BRIEF & SCOPE ================= */}
        <section id="section-02" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">02 BRIEF &amp; SCOPE</div>

            <div className="mv-editorial-grid mv-2col">
              <div className="mv-editorial-col">
                <h3 className="mv-col-heading">THE <span className="highlight-maroon">BRIEF</span></h3>
                <p className="mv-text">
                  Our digital lives are spread across multiple platforms, from photographs and documents to emails, social accounts and subscriptions.
                </p>
                <p className="mv-text">
                  My Vault explores how people can take control of this growing digital footprint and decide what should happen to their information if they are no longer able to manage it themselves.
                </p>
                <p className="mv-text">
                  The objective was to design a centralized experience that makes <strong>digital continuity</strong> easier to understand, organize and manage, while keeping <strong>privacy and individual choice</strong> at its core.
                </p>
              </div>

              <div className="mv-editorial-col">
                <h3 className="mv-col-heading">SCOPE OF <span className="highlight-maroon">WORK</span></h3>
                <ul className="mv-scope-list">
                  <li>UX Research</li>
                  <li>User Interviews &amp; Surveys</li>
                  <li>Research Synthesis</li>
                  <li>Persona Development</li>
                  <li>Journey Mapping</li>
                  <li>Information Architecture</li>
                  <li>Concept Development</li>
                  <li>User Flows</li>
                  <li>Wireframing</li>
                  <li>Interaction Design</li>
                  <li>UI Design</li>
                  <li>Usability Testing</li>
                  <li>High-Fidelity Prototyping</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 03 THE PROBLEM ================= */}
        <section id="section-03" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">03 THE PROBLEM</div>

            <h3 className="mv-col-heading">THE <span className="highlight-maroon">PROBLEM</span></h3>
            <h4 className="mv-headline-sub">One digital life. Many disconnected platforms.</h4>

            <div className="mv-text-block">
              <p className="mv-text">
                People store years of personal information across different digital services, each with its own access controls, settings and recovery processes.
              </p>
              <p className="mv-text">
                However, there is no simple way to view this information collectively, decide what matters, and communicate who should have access to it.
              </p>
              <p className="mv-text">
                The challenge goes beyond preserving information. It is about <strong>balancing access, privacy, trust and personal choice</strong>.
              </p>
            </div>

            <div className="mv-callout-box">
              <span className="mv-callout-label">THE PROBLEM STATEMENT</span>
              <p className="mv-callout-text">
                People lack a manageable way to review fragmented digital information and communicate their continuity preferences, creating uncertainty around what should be preserved, shared or kept private.
              </p>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 04 RESEARCH & FINDINGS ================= */}
        <section id="section-04" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">04 RESEARCH &amp; FINDINGS</div>

            <h3 className="mv-col-heading"><span className="highlight-maroon">RESEARCH</span></h3>
            <h4 className="mv-headline-sub">Understanding digital behaviour, privacy and preparedness.</h4>
            <p className="mv-text mv-mb-lg">
              To understand how people manage their digital lives, I combined primary and secondary research over a four-week research phase.
            </p>

            {/* Primary & Secondary Research */}
            <div className="mv-cards-2col">
              <div className="mv-card-dark">
                <span className="mv-num-badge">01</span>
                <h4 className="mv-card-title">Primary Research</h4>
                <ul className="mv-bullet-list mv-mt-xs">
                  <li><strong>91 survey responses</strong> to understand digital habits, awareness and privacy concerns.</li>
                  <li><strong>8 individual interviews</strong> across different age groups and backgrounds.</li>
                  <li>Research synthesis through affinity mapping, behavioural segmentation and user journey mapping.</li>
                </ul>
              </div>

              <div className="mv-card-dark">
                <span className="mv-num-badge">02</span>
                <h4 className="mv-card-title">Secondary Research</h4>
                <p className="mv-card-desc">
                  Explored existing digital legacy solutions, academic literature and industry resources, including:
                </p>
                <ul className="mv-bullet-list mv-mt-xs">
                  <li>Digital Legacy: A Systematic Literature Review (ACM)</li>
                  <li>Digital Death Survey 2024</li>
                  <li>Apple Legacy Contact</li>
                  <li>Google Inactive Account Manager</li>
                  <li>Research on digital identity, privacy and continuing digital connections.</li>
                </ul>
              </div>
            </div>

            {/* Key Research Findings Stats */}
            <h3 className="mv-subsection-heading">KEY RESEARCH <span className="highlight-maroon">FINDINGS</span></h3>
            <div className="mv-cards-4col">
              <div className="mv-stat-card">
                <span className="mv-stat-num">82%</span>
                <p className="mv-card-desc">Store important information across multiple places.</p>
              </div>
              <div className="mv-stat-card">
                <span className="mv-stat-num">71%</span>
                <p className="mv-card-desc">Identify privacy as a major concern when it comes to digital access.</p>
              </div>
              <div className="mv-stat-card">
                <span className="mv-stat-num">78%</span>
                <p className="mv-card-desc">Had never heard of the term digital legacy.</p>
              </div>
              <div className="mv-stat-card">
                <span className="mv-stat-num">70%</span>
                <p className="mv-card-desc">Say their digital information is spread across multiple platforms.</p>
              </div>
            </div>

            {/* What the Research Revealed */}
            <h3 className="mv-subsection-heading">WHAT THE RESEARCH <span className="highlight-maroon">REVEALED</span></h3>
            <div className="mv-cards-5col">
              <div className="mv-card">
                <span className="mv-num-badge">01</span>
                <h4 className="mv-card-title">Fragmentation</h4>
                <p className="mv-card-desc">Important information is distributed across multiple platforms, making it difficult to maintain an overview.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">02</span>
                <h4 className="mv-card-title">Privacy &amp; Control</h4>
                <p className="mv-card-desc">People want selective access, not unrestricted access to their entire digital lives.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">03</span>
                <h4 className="mv-card-title">Emotional Value</h4>
                <p className="mv-card-desc">Photographs, videos and personal records carry meaning beyond their practical value.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">04</span>
                <h4 className="mv-card-title">Lack of Awareness</h4>
                <p className="mv-card-desc">People recognize the importance of their digital information but often do not know where to begin organizing it.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">05</span>
                <h4 className="mv-card-title">Trust &amp; Preparedness</h4>
                <p className="mv-card-desc">People need a clear way to communicate their preferences to someone they trust.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 05 USERS & PERSONAS ================= */}
        <section id="section-05" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">05 USERS &amp; PERSONAS</div>

            <h3 className="mv-col-heading">USERS &amp; <span className="highlight-maroon">PERSONAS</span></h3>
            <h4 className="mv-headline-sub">Understanding different digital behaviours.</h4>
            <p className="mv-text mv-mb-lg">
              Research identified four behavioural user segments:
            </p>

            {/* 4 Behavioural Segments */}
            <div className="mv-cards-4col">
              <div className="mv-card">
                <span className="mv-pill-badge">SEGMENT 01</span>
                <h4 className="mv-card-title">Digital Accumulators</h4>
                <p className="mv-card-desc">High volumes of digital information with little organization.</p>
              </div>
              <div className="mv-card">
                <span className="mv-pill-badge">SEGMENT 02</span>
                <h4 className="mv-card-title">Memory Keepers</h4>
                <p className="mv-card-desc">Value preserving personal memories and meaningful records.</p>
              </div>
              <div className="mv-card">
                <span className="mv-pill-badge">SEGMENT 03</span>
                <h4 className="mv-card-title">Privacy Controllers</h4>
                <p className="mv-card-desc">Want granular control over access and information sharing.</p>
              </div>
              <div className="mv-card">
                <span className="mv-pill-badge">SEGMENT 04</span>
                <h4 className="mv-card-title">Digital Dependents</h4>
                <p className="mv-card-desc">Rely on trusted individuals for digital assistance.</p>
              </div>
            </div>

            {/* Primary Persona */}
            <div className="mv-persona-primary">
              <div className="mv-persona-header">
                <span className="mv-pill-badge">PRIMARY PERSONA</span>
                <h4 className="mv-persona-name font-instrument">The Digital Accumulator · 34 · Marketing Professional</h4>
                <p className="mv-text mv-mt-xs">
                  A frequent digital user who stores personal and professional information across multiple platforms but struggles to organize it or decide what should remain accessible in the future.
                </p>
              </div>

              <div className="mv-editorial-grid mv-2col mv-mt-lg">
                <div>
                  <h5 className="mv-col-heading">NEEDS</h5>
                  <ul className="mv-bullet-list">
                    <li>A clear overview of digital information.</li>
                    <li>Selective access and privacy controls.</li>
                    <li>Simple guidance to get started.</li>
                  </ul>
                </div>
                <div>
                  <h5 className="mv-col-heading">FRUSTRATIONS</h5>
                  <ul className="mv-bullet-list">
                    <li>Fragmented accounts and information.</li>
                    <li>Uncertainty about what should be preserved.</li>
                    <li>Lack of control over future access.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 06 OPPORTUNITY & CONCEPTS ================= */}
        <section id="section-06" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">06 OPPORTUNITY &amp; CONCEPTS</div>

            <h3 className="mv-col-heading">DESIGN <span className="highlight-maroon">OPPORTUNITY</span></h3>
            <h4 className="mv-headline-sub">From managing accounts to managing continuity.</h4>
            <p className="mv-text mv-mb-lg">
              The research highlighted an opportunity to create an experience that brings five important decisions together. The goal was to make digital continuity approachable through a guided experience that allows people to make informed choices without feeling overwhelmed.
            </p>

            {/* 5 Decisions Flow */}
            <div className="mv-flow-card mv-mb-xl">
              <div className="mv-flow-steps-grid">
                <div className="mv-flow-box">
                  <span className="mv-flow-num">01</span>
                  <span className="mv-flow-name">UNDERSTAND</span>
                </div>
                <span className="mv-flow-arrow">→</span>
                <div className="mv-flow-box">
                  <span className="mv-flow-num">02</span>
                  <span className="mv-flow-name">ORGANIZE</span>
                </div>
                <span className="mv-flow-arrow">→</span>
                <div className="mv-flow-box">
                  <span className="mv-flow-num">03</span>
                  <span className="mv-flow-name">DECIDE</span>
                </div>
                <span className="mv-flow-arrow">→</span>
                <div className="mv-flow-box">
                  <span className="mv-flow-num">04</span>
                  <span className="mv-flow-name">NOMINATE</span>
                </div>
                <span className="mv-flow-arrow">→</span>
                <div className="mv-flow-box mv-flow-box-accent">
                  <span className="mv-flow-num">05</span>
                  <span className="mv-flow-name">COMMUNICATE</span>
                </div>
              </div>
            </div>

            {/* Concept Exploration */}
            <h3 className="mv-col-heading">CONCEPT <span className="highlight-maroon">EXPLORATION</span></h3>
            <p className="mv-text mv-mb-lg">
              Three concepts. One proposed direction. I explored three different approaches before selecting the final concept.
            </p>

            <div className="mv-cards-3col">
              <div className="mv-card">
                <span className="mv-pill-badge">CONCEPT A</span>
                <h4 className="mv-card-title">In-app Continuity Prompt</h4>
                <p className="mv-card-desc">
                  Contextual reminders within existing digital services to encourage users to review their continuity preferences.
                </p>
                <div className="mv-concept-meta">
                  <span className="mv-concept-tag"><strong>Strength:</strong> Timely and contextual.</span>
                  <span className="mv-concept-tag"><strong>Limitation:</strong> Restricted to individual platforms.</span>
                </div>
              </div>

              <div className="mv-card-dark mv-card-accent">
                <span className="mv-pill-badge">CONCEPT B · SELECTED</span>
                <h4 className="mv-card-title">Centralized Digital Continuity Hub</h4>
                <p className="mv-card-desc">
                  A single dashboard bringing connected services, information, permissions and trusted contacts together.
                </p>
                <div className="mv-concept-meta">
                  <span className="mv-concept-tag"><strong>Strength:</strong> Unified overview and greater control.</span>
                  <span className="mv-concept-tag"><strong>Limitation:</strong> Higher setup and integration complexity.</span>
                </div>
              </div>

              <div className="mv-card">
                <span className="mv-pill-badge">CONCEPT C</span>
                <h4 className="mv-card-title">Guided Continuity Checklist</h4>
                <p className="mv-card-desc">
                  A step-by-step checklist to help users organize information and document their preferences.
                </p>
                <div className="mv-concept-meta">
                  <span className="mv-concept-tag"><strong>Strength:</strong> Simple and easy to understand.</span>
                  <span className="mv-concept-tag"><strong>Limitation:</strong> Relies heavily on manual follow-through.</span>
                </div>
              </div>
            </div>

            <div className="mv-callout-box">
              <span className="mv-callout-label">SELECTED CONCEPT: CENTRALIZED HUB</span>
              <p className="mv-callout-text">
                The centralized hub was selected because it offered the strongest combination of unified visibility, selective permissions and long-term flexibility. The final direction also incorporated guided onboarding and contextual prompts to make the setup process easier.
              </p>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 07 INFORMATION ARCHITECTURE ================= */}
        <section id="section-07" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">07 INFORMATION ARCHITECTURE</div>

            <h3 className="mv-col-heading">INFORMATION <span className="highlight-maroon">ARCHITECTURE</span></h3>
            <h4 className="mv-headline-sub">One overview, with distinct control areas.</h4>
            <p className="mv-text mv-mb-lg">
              The information architecture was structured around the decisions users need to make rather than simply grouping features together.
            </p>

            <div className="mv-cards-5col">
              <div className="mv-card-dark">
                <span className="mv-num-badge">01</span>
                <h4 className="mv-card-title">Services</h4>
                <p className="mv-card-desc">Connect and organize supported digital accounts.</p>
              </div>
              <div className="mv-card-dark">
                <span className="mv-num-badge">02</span>
                <h4 className="mv-card-title">Information</h4>
                <p className="mv-card-desc">View eligible information categories such as photographs and documents.</p>
              </div>
              <div className="mv-card-dark">
                <span className="mv-num-badge">03</span>
                <h4 className="mv-card-title">People</h4>
                <p className="mv-card-desc">Add trusted nominees and manage their assigned access.</p>
              </div>
              <div className="mv-card-dark">
                <span className="mv-num-badge">04</span>
                <h4 className="mv-card-title">Permissions</h4>
                <p className="mv-card-desc">Choose what information can be shared and what should remain private.</p>
              </div>
              <div className="mv-card-dark">
                <span className="mv-num-badge">05</span>
                <h4 className="mv-card-title">Preferences</h4>
                <p className="mv-card-desc">Define access conditions and review or update existing choices.</p>
              </div>
            </div>

            <p className="mv-text mv-mt-lg">
              <strong>Global controls</strong> include security, consent, access status and the ability to edit or revoke permissions.
            </p>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 08 KEY USER FLOW ================= */}
        <section id="section-08" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">08 KEY USER FLOW</div>

            <h3 className="mv-col-heading">KEY USER <span className="highlight-maroon">FLOW</span></h3>
            <h4 className="mv-headline-sub">Connect → Select → Nominate → Control → Review</h4>

            <div className="mv-cards-5col mv-mt-lg">
              <div className="mv-card">
                <span className="mv-num-badge">01</span>
                <h4 className="mv-card-title">Connect a Service</h4>
                <p className="mv-card-desc">The user connects a supported digital account through an authorization-based flow.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">02</span>
                <h4 className="mv-card-title">Select Information</h4>
                <p className="mv-card-desc">The user chooses eligible information categories and defines what should remain private.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">03</span>
                <h4 className="mv-card-title">Nominate a Trusted Person</h4>
                <p className="mv-card-desc">A nominee is added through their email address and completes a verification step.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">04</span>
                <h4 className="mv-card-title">Set Access Conditions</h4>
                <p className="mv-card-desc">The user defines which nominee can access which information and under what conditions.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">05</span>
                <h4 className="mv-card-title">Review &amp; Manage</h4>
                <p className="mv-card-desc">All permissions remain visible and can be updated or revoked by the account owner.</p>
              </div>
            </div>

            <div className="mv-callout-box">
              <span className="mv-callout-label">THE CONTINUITY PROCESS</span>
              <p className="mv-callout-text">
                <strong>Nominee verification and access activation are separate steps.</strong> A nominee's email verification does not grant access. Access remains inactive until a continuity claim is submitted, the required documentation (including a death certificate in the proposed flow) is reviewed, and the claim is approved.
              </p>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 09 DESIGN FOCUS ================= */}
        <section id="section-09" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">09 DESIGN FOCUS</div>

            <h3 className="mv-col-heading">DESIGN <span className="highlight-maroon">FOCUS</span></h3>
            <h4 className="mv-headline-sub">Privacy should be a choice, not an assumption.</h4>

            <div className="mv-cards-3col mv-mt-lg">
              <div className="mv-card">
                <span className="mv-num-badge">01</span>
                <h4 className="mv-card-title">Selective Permissions</h4>
                <p className="mv-card-desc">Allow users to define access at the information-category level instead of granting unrestricted access.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">02</span>
                <h4 className="mv-card-title">Trusted Nominees</h4>
                <p className="mv-card-desc">Give users control over who receives access and what each person can see.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">03</span>
                <h4 className="mv-card-title">Connected Services</h4>
                <p className="mv-card-desc">Organize supported digital services in one place, with related services grouped for easier management.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">04</span>
                <h4 className="mv-card-title">Security &amp; Verification</h4>
                <p className="mv-card-desc">Incorporate authentication, two-factor verification and distinct verification stages into the proposed experience.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">05</span>
                <h4 className="mv-card-title">Review &amp; Revoke</h4>
                <p className="mv-card-desc">Keep preferences editable so users can change their decisions over time.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 10 USER TESTING: ROUND 1 ================= */}
        <section id="section-10" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">10 USER TESTING · ROUND 1</div>

            <h3 className="mv-col-heading">USER TESTING <span className="highlight-maroon">ROUND 1</span></h3>
            <h4 className="mv-headline-sub">Testing the low-fidelity experience.</h4>
            <p className="mv-text mv-mb-lg">
              I conducted moderated walkthroughs using low-fidelity wireframes with friends aged 21–25, parents and a faculty reviewer.
            </p>

            <div className="mv-callout-box mv-mb-xl">
              <span className="mv-callout-label">OBJECTIVE</span>
              <p className="mv-callout-text">
                Understand whether users could identify the purpose of My Vault and navigate the essential tasks of connecting services, selecting information and assigning nominees.
              </p>
            </div>

            <div className="mv-cards-2col">
              <div className="mv-card-dark">
                <span className="mv-pill-badge">KEY OBSERVATIONS</span>
                <ul className="mv-bullet-list mv-mt-sm">
                  <li>The purpose of the platform was not immediately clear.</li>
                  <li>Some screens contained too much explanatory text.</li>
                  <li>The relationship between services, groups and nominees needed clarification.</li>
                  <li>Users wanted more reassurance around privacy and access boundaries.</li>
                  <li>The activation process needed clearer communication.</li>
                </ul>
              </div>

              <div className="mv-card-dark mv-card-accent">
                <span className="mv-pill-badge">DESIGN ITERATIONS</span>
                <ul className="mv-bullet-list mv-mt-sm">
                  <li>Simplified the dashboard introduction.</li>
                  <li>Reduced unnecessary explanatory text.</li>
                  <li>Clarified the service → category → nominee relationship.</li>
                  <li>Added clearer review and confirmation steps.</li>
                  <li>Made inactive and activated access states more explicit.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 11 VISUAL IDENTITY & DESIGN SYSTEM ================= */}
        <section id="section-11" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">11 VISUAL IDENTITY &amp; DESIGN SYSTEM</div>

            <h3 className="mv-col-heading">VISUAL <span className="highlight-maroon">IDENTITY</span></h3>
            <h4 className="mv-headline-sub">Minimal, structured and security-focused.</h4>
            <p className="mv-text mv-mb-lg">
              The visual direction was designed to communicate clarity, trust and control without making the interface feel intimidating.
            </p>

            {/* Typography */}
            <div className="mv-cards-2col">
              <div className="mv-type-card">
                <span className="mv-type-tag">DISPLAY HEADLINES</span>
                <h4 className="mv-font-name font-instrument">Instrument Serif / Georgia</h4>
                <div className="mv-font-specimen font-instrument">
                  Your digital life, organised.
                </div>
                <p className="mv-card-desc">Used for large, calm editorial headlines to establish human warmth and clarity.</p>
              </div>

              <div className="mv-type-card">
                <span className="mv-type-tag">INTERFACE &amp; PRINCIPLES</span>
                <h4 className="mv-font-name">Design Principles</h4>
                <ul className="mv-bullet-list mv-mt-xs">
                  <li>Strong visual hierarchy</li>
                  <li>Minimal layouts and generous whitespace</li>
                  <li>Consistent spacing and alignment</li>
                  <li>Clear interaction states</li>
                  <li>Visible security and permission indicators</li>
                </ul>
              </div>
            </div>

            {/* Colour Palette */}
            <h3 className="mv-subsection-heading">COLOUR <span className="highlight-maroon">PALETTE</span></h3>
            <div className="mv-color-grid">
              <div className="mv-color-card">
                <div className="mv-color-swatch swatch-mv-black">
                  <span className="mv-swatch-title light-text">BLACK</span>
                </div>
                <div className="mv-color-role">Primary actions, emphasis &amp; high-contrast text</div>
              </div>

              <div className="mv-color-card">
                <div className="mv-color-swatch swatch-mv-offwhite">
                  <span className="mv-swatch-title dark-text">OFF-WHITE</span>
                </div>
                <div className="mv-color-role">Calm dashboard canvas &amp; clean cards</div>
              </div>

              <div className="mv-color-card">
                <div className="mv-color-swatch swatch-mv-bluegrey">
                  <span className="mv-swatch-title light-text">MUTED BLUE-GREY</span>
                </div>
                <div className="mv-color-role">Structured navigation &amp; metadata labels</div>
              </div>

              <div className="mv-color-card">
                <div className="mv-color-swatch swatch-mv-paleblue">
                  <span className="mv-swatch-title dark-text">PALE BLUE</span>
                </div>
                <div className="mv-color-role">Subtle status &amp; continuity highlights</div>
              </div>

              <div className="mv-color-card">
                <div className="mv-color-swatch swatch-mv-neutralgrey">
                  <span className="mv-swatch-title dark-text">NEUTRAL GREY</span>
                </div>
                <div className="mv-color-role">Dividers, borders &amp; secondary text</div>
              </div>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 12 FINAL UI & HIGH-FIDELITY PROTOTYPE ================= */}
        <section id="section-12" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">12 FINAL UI &amp; HIGH-FIDELITY PROTOTYPE</div>

            <div className="mv-proto-header">
              <div>
                <h3 className="mv-col-heading mv-mb-sm">INTRODUCING <span className="highlight-maroon">MY VAULT</span></h3>
                <p className="mv-text">
                  My Vault brings connected services, information categories, trusted nominees and access preferences into one centralized dashboard.
                </p>
              </div>

              <a
                href={liveProtoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mv-proto-external-btn"
              >
                Open Live Prototype ↗
              </a>
            </div>

            {/* 6 Key Features */}
            <div className="mv-cards-3col mv-mb-xl">
              <div className="mv-card">
                <span className="mv-num-badge">01</span>
                <h4 className="mv-card-title">Connected Services</h4>
                <p className="mv-card-desc">Organize supported digital accounts within a unified interface.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">02</span>
                <h4 className="mv-card-title">Selective Permissions</h4>
                <p className="mv-card-desc">Choose eligible information categories and define what remains private.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">03</span>
                <h4 className="mv-card-title">Groups</h4>
                <p className="mv-card-desc">Organize related services and assign access collectively.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">04</span>
                <h4 className="mv-card-title">Trusted Nominees</h4>
                <p className="mv-card-desc">Add trusted individuals and manage their individual access permissions.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">05</span>
                <h4 className="mv-card-title">Continuity Status</h4>
                <p className="mv-card-desc">Clearly distinguish between pending verification, inactive access and approved access states.</p>
              </div>
              <div className="mv-card">
                <span className="mv-num-badge">06</span>
                <h4 className="mv-card-title">Account Security</h4>
                <p className="mv-card-desc">Include authentication and verification at appropriate stages of the experience.</p>
              </div>
            </div>

            {/* Live Web Prototype Embed */}
            <div className="mv-proto-wrapper">
              <iframe
                title="My Vault Live Interactive Prototype"
                className="mv-proto-iframe"
                src={liveProtoUrl}
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 13 USER TESTING: ROUND 2 ================= */}
        <section id="section-13" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">13 USER TESTING · ROUND 2</div>

            <h3 className="mv-col-heading">USER TESTING <span className="highlight-maroon">ROUND 2</span></h3>
            <h4 className="mv-headline-sub">Refining the high-fidelity experience.</h4>
            <p className="mv-text mv-mb-lg">
              The second round focused on evaluating the final prototype's readability, visual hierarchy and ease of completing important tasks.
            </p>

            <div className="mv-cards-3col">
              <div className="mv-card-dark">
                <span className="mv-pill-badge">TESTING FOCUS</span>
                <ul className="mv-bullet-list mv-mt-sm">
                  <li>Understanding the difference between a connected service and a permission.</li>
                  <li>Assigning an information category to a trusted person.</li>
                  <li>Finding how to review or revoke access.</li>
                </ul>
              </div>

              <div className="mv-card-dark">
                <span className="mv-pill-badge">KEY OBSERVATIONS</span>
                <ul className="mv-bullet-list mv-mt-sm">
                  <li>Some text and interface elements lacked sufficient contrast.</li>
                  <li>Font weights made certain information compete for attention.</li>
                  <li>Some screens included unnecessary information.</li>
                  <li>Important actions and status indicators needed stronger visual emphasis.</li>
                </ul>
              </div>

              <div className="mv-card-dark mv-card-accent">
                <span className="mv-pill-badge">FINAL REFINEMENTS</span>
                <p className="mv-card-desc mv-mt-sm">
                  The interface was refined through improved contrast, clearer typography, reduced visual clutter and stronger emphasis on important actions and status information.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 14 THE EXPERIENCE ================= */}
        <section id="section-14" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">14 THE EXPERIENCE</div>

            <h3 className="mv-col-heading">THE <span className="highlight-maroon">EXPERIENCE</span></h3>
            <h4 className="mv-headline-sub">From scattered digital information to intentional digital continuity.</h4>

            <div className="mv-text-block mv-mb-xl">
              <p className="mv-text">
                My Vault brings the different aspects of a person's digital life into one understandable space.
              </p>
              <p className="mv-text">
                Instead of treating access as an all-or-nothing decision, it gives users a structured way to organize information, define personal boundaries and communicate their choices to people they trust.
              </p>
            </div>

            <div className="mv-experience-showcase">
              <img
                src="/my-vault.jpg"
                alt="My Vault Digital Continuity Experience Showcase"
                className="mv-showcase-img mv-hd-image"
              />
            </div>
          </div>
        </section>

        <div className="mv-divider" />

        {/* ================= 15 OUTCOME & REFLECTION ================= */}
        <section id="section-15" className="mv-section">
          <div className="mv-container">
            <div className="mv-section-tag">15 OUTCOME &amp; REFLECTION</div>

            <div className="mv-editorial-grid mv-2col">
              <div className="mv-editorial-col">
                <h3 className="mv-col-heading">THE <span className="highlight-maroon">OUTCOME</span></h3>
                <p className="mv-text">
                  A centralized digital continuity experience designed around <strong>organization, consent, privacy and control</strong>.
                </p>
                <p className="mv-text">
                  The project brings together research, information architecture, interaction design and usability evaluation to explore how people can better prepare their digital lives for the future.
                </p>
              </div>

              <div className="mv-editorial-col">
                <h3 className="mv-col-heading">WHAT I <span className="highlight-maroon">LEARNED</span></h3>
                <p className="mv-text">
                  My Vault challenged me to think beyond conventional account management and consider the <strong>emotional and ethical aspects</strong> of digital experiences.
                </p>
                <p className="mv-text">
                  One of the biggest learnings was understanding that designing for access is also designing for boundaries. A good experience should not simply make information available; it should give people the confidence and control to decide what happens to it.
                </p>
                <p className="mv-text">
                  The project strengthened my approach to research-driven product design, especially when working with sensitive information, complex user flows and multiple stakeholder needs.
                </p>
              </div>
            </div>

            {/* Explore the Full Project */}
            <div className="mv-explore-box">
              <div>
                <h3 className="mv-col-heading mv-mb-sm">EXPLORE THE FULL <span className="highlight-maroon">PROJECT</span></h3>
                <p className="mv-text" style={{ marginBottom: 0 }}>
                  View the complete process, research documentation and design exploration.
                </p>
              </div>

              <div className="mv-explore-actions">
                <a
                  href={liveProtoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mv-proto-external-btn"
                >
                  View Live Prototype ↗
                </a>
                <span className="mv-proto-secondary-btn">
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
