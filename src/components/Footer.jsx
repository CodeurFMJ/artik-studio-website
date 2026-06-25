import { MessageCircle, Phone, Mail } from 'lucide-react'

const FacebookIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)

const InstagramIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

export default function Footer({ whatsappUrl }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-text">artik <span>studio</span></div>
            </div>
            <p>
              Ton idée. Mon expertise. Ton succès.
              <br /><br />
              Agence de communication et de développement digital
              au Cameroun. Nous accompagnons les entreprises dans
              leur transformation numérique.
            </p>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <a href="#services">Communication digitale</a>
            <a href="#services">Création de visuels</a>
            <a href="#services">Publicité digitale</a>
            <a href="#services">Développement web</a>
            <a href="#services">Systèmes de gestion</a>
          </div>

          <div className="footer-column">
            <h4>Agence</h4>
            <a href="#about">À propos</a>
            <a href="#portfolio">Réalisations</a>
            <a href="#contact">Contact</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>

          <div className="footer-column">
            <h4>Contact</h4>
            <a href="tel:+237687240209" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={16} /> +237 687 24 02 09</a>
            <a href="mailto:franckmevaa21@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mail size={16} /> franckmevaa21@gmail.com</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><MessageCircle size={16} /> WhatsApp</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} ARTIK STUDIO. Tous droits réservés.</p>
          <div className="footer-socials">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
              aria-label="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
            <a
              href="#"
              className="footer-social"
              aria-label="Facebook"
            >
              <FacebookIcon size={20} />
            </a>
            <a
              href="#"
              className="footer-social"
              aria-label="Instagram"
            >
              <InstagramIcon size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
