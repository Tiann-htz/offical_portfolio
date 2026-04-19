import './Hero.css'

function DevIcon() {
  return (
    <svg viewBox="0 0 400 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-svg">
      <rect x="60" y="40" width="280" height="200" rx="16" fill="rgba(167,139,250,0.08)" stroke="rgba(167,139,250,0.3)" strokeWidth="1.5"/>
      <rect x="60" y="40" width="280" height="32" rx="16" fill="rgba(167,139,250,0.12)" stroke="rgba(167,139,250,0.2)" strokeWidth="1"/>
      <circle cx="84" cy="56" r="6" fill="#ff6b6b" opacity="0.8"/>
      <circle cx="104" cy="56" r="6" fill="#ffd93d" opacity="0.8"/>
      <circle cx="124" cy="56" r="6" fill="#6bcb77" opacity="0.8"/>
      <text x="90" y="105" fill="#a78bfa" fontSize="13" fontFamily="monospace" opacity="0.9">&lt;Christian</text>
      <text x="106" y="125" fill="#f9a8d4" fontSize="13" fontFamily="monospace" opacity="0.85">  role=<tspan fill="#86efac">"Frontend Dev"</tspan></text>
      <text x="106" y="145" fill="#f9a8d4" fontSize="13" fontFamily="monospace" opacity="0.85">  passion=<tspan fill="#86efac">"UI/UX"</tspan></text>
      <text x="106" y="165" fill="#f9a8d4" fontSize="13" fontFamily="monospace" opacity="0.85">  stack=<tspan fill="#86efac">"React + Vite"</tspan></text>
      <text x="90" y="185" fill="#a78bfa" fontSize="13" fontFamily="monospace" opacity="0.9">/&gt;</text>
      <rect x="100" y="255" width="200" height="48" rx="12" fill="rgba(167,139,250,0.1)" stroke="rgba(167,139,250,0.25)" strokeWidth="1.2"/>
      <text x="200" y="284" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="monospace" textAnchor="middle">npm run dev — ready ✓</text>
      <circle cx="320" cy="80" r="24" fill="rgba(167,139,250,0.1)" stroke="rgba(167,139,250,0.3)" strokeWidth="1.2"/>
      <text x="320" y="86" fill="#a78bfa" fontSize="18" fontFamily="monospace" textAnchor="middle">⚛</text>
      <circle cx="48" cy="180" r="16" fill="rgba(249,168,212,0.1)" stroke="rgba(249,168,212,0.3)" strokeWidth="1"/>
      <text x="48" y="185" fill="#f9a8d4" fontSize="11" fontFamily="monospace" textAnchor="middle">{}</text>
      <circle cx="330" cy="260" r="20" fill="rgba(134,239,172,0.08)" stroke="rgba(134,239,172,0.25)" strokeWidth="1"/>
      <text x="330" y="266" fill="#86efac" fontSize="12" fontFamily="monospace" textAnchor="middle">&lt;/&gt;</text>
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <div className="hero-left">
          <p className="hero-eyebrow">
            <span className="eyebrow-icon">✦</span> Building Digital Experiences
          </p>
          <h1 className="hero-title">
            Frontend<br />
            <span className="hero-title-accent">Designer</span>
          </h1>
          <p className="hero-description">
            Crafting modern, interactive, and pixel-perfect interfaces
            that bring ideas to life with cutting-edge technology.
          </p>
          <div className="hero-tags">
            {['React', 'Vite', 'JavaScript', 'CSS'].map(tag => (
              <span key={tag} className="hero-tag">{tag}</span>
            ))}
          </div>
          <div className="hero-actions">
            <a href="#portfolio" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-secondary">Contact Me</a>
          </div>
          <div className="hero-socials">
            <a href="#" className="social-btn" aria-label="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a href="#" className="social-btn" aria-label="Email">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m2 7 10 7 10-7"/>
              </svg>
            </a>
            <a href="#" className="social-btn" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
          </div>
        </div>
        <div className="hero-right">
          <DevIcon />
        </div>
      </div>
    </section>
  )
}