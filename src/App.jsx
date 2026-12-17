import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Work from './pages/Work'
import About from './pages/About'
import Contact from './pages/Contact'
import ButterAndBeyond from './pages/ButterAndBeyond'
import UrbanKart from './pages/UrbanKart'
import MyVault from './pages/MyVault'
import Groceria from './pages/Groceria'
import CustomCursor from './components/CustomCursor'
import './App.css'

const SITE_URL = 'https://vidhi-portfolio-ivory.vercel.app'

const ROUTE_META = {
  '/': {
    title: 'Vidhi Ambade | UI/UX & Interaction Designer',
    description:
      'Vidhi Ambade is a UI/UX, interaction, and web designer focused on creating intuitive, functional and visually refined digital experiences through UX research, interaction design and thoughtful problem-solving.',
  },
  '/work': {
    title: 'Work — Vidhi Ambade | UI/UX & Interaction Designer',
    description:
      'Explore UI/UX design case studies by Vidhi Ambade, including My Vault, Groceria, UrbanKart, and Butter & Beyond.',
  },
  '/about': {
    title: 'About Vidhi Ambade | UI/UX & Interaction Designer',
    description:
      'Learn about Vidhi Ambade — B.Des. User Experience Design student at Symbiosis International University working across UX research, interaction design, and web design.',
  },
  '/contact': {
    title: 'Contact Vidhi Ambade | UI/UX & Interaction Designer',
    description:
      'Get in touch with Vidhi Ambade for UI/UX design internships, product design collaborations, or freelance opportunities.',
  },
  '/work/myvault': {
    title: 'My Vault Case Study — Vidhi Ambade | UI/UX Designer',
    description:
      'My Vault UI/UX case study by Vidhi Ambade: a centralized digital continuity dashboard helping users organize digital assets, privacy controls, and trusted nominees.',
  },
  '/work/groceria': {
    title: 'Groceria Case Study — Vidhi Ambade | UI/UX Designer',
    description:
      'Groceria mobile UX case study by Vidhi Ambade: a smart grocery management app combining price comparison, shared lists, pantry expiry alerts, and budget tracking.',
  },
  '/work/urbankart': {
    title: 'UrbanKart Case Study — Vidhi Ambade | UI/UX Designer',
    description:
      'UrbanKart web dashboard case study by Vidhi Ambade: retail inventory management designed to simplify multi-store stock visibility and reordering.',
  },
  '/work/butterandbeyond': {
    title: 'Butter & Beyond Case Study — Vidhi Ambade | UI/UX Designer',
    description:
      'Butter & Beyond UI/UX and branding case study by Vidhi Ambade: a warm artisanal bakery and digital ordering experience.',
  },
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function RouteSEO() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = ROUTE_META[pathname] || ROUTE_META['/']
    document.title = meta.title

    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) descEl.setAttribute('content', meta.description)

    const ogTitleEl = document.querySelector('meta[property="og:title"]')
    if (ogTitleEl) ogTitleEl.setAttribute('content', meta.title)

    const ogDescEl = document.querySelector('meta[property="og:description"]')
    if (ogDescEl) ogDescEl.setAttribute('content', meta.description)

    const canonicalUrl = pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`
    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl)
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteSEO />
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/myvault" element={<MyVault />} />
        <Route path="/work/groceria" element={<Groceria />} />
        <Route path="/work/butterandbeyond" element={<ButterAndBeyond />} />
        <Route path="/work/urbankart" element={<UrbanKart />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
