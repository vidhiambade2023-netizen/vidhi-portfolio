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

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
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
