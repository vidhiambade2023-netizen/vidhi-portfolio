import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import './AboutSection.css'

export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* Left Side: Polaroid Photo Frame */}
        <div className="about-frame-wrapper">
          <div className="about-polaroid-frame">
            <div className="about-polaroid-photo-box">
              <img
                src="/about-polaroid.jpg"
                alt="Vidhi Ambade"
                className="about-polaroid-img"
              />
            </div>
            <div className="about-polaroid-chin" aria-hidden="true" />
          </div>
        </div>

        {/* Right Side: About Paragraph & Neumorphic Contact Button */}
        <div className="about-content">
          <span className="about-title-tag">ABOUT</span>
          <p className="about-paragraph">
            I’m a UI/UX design student who’s curious about people, ideas, and the little details that shape an experience. I like exploring, questioning, and designing things that make sense.
          </p>

          <Link to="/contact" className="about-cta-link">
            <div className="about-btn-wrapper">
              <Button className="about-contact-btn">
                Contact Me
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Button>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
