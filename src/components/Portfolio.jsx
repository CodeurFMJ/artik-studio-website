import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Palette, Globe } from 'lucide-react'

/* 
  Portfolio items reference images from the public/images/portfolio/ directory.
  The images need to be placed there manually since Vite --overwrite removed
  the original folders. We'll use placeholder-safe references.
*/

const visualProjects = [
  {
    title: 'BH Consulting SARL',
    category: 'Identité visuelle',
    images: [
      'images/portfolio/visuel/bh-consulting/creation-1.jpeg',
      'images/portfolio/visuel/bh-consulting/creation-2.jpeg',
      'images/portfolio/visuel/bh-consulting/creation-3.jpeg',
      'images/portfolio/visuel/bh-consulting/creation-4.jpeg',
    ]
  },
  {
    title: 'Blind Parfum',
    category: 'Branding & Produits',
    images: [
      'images/portfolio/visuel/blind-parfum/1.jpeg',
      'images/portfolio/visuel/blind-parfum/2.jpeg',
      'images/portfolio/visuel/blind-parfum/3.jpeg',
      'images/portfolio/visuel/blind-parfum/4.jpeg',
    ]
  },
  {
    title: 'Chrono Impact',
    category: 'Service de livraison',
    images: [
      'images/portfolio/visuel/chrono-impact/creation-1.jpeg',
      'images/portfolio/visuel/chrono-impact/creation-2.jpeg',
      'images/portfolio/visuel/chrono-impact/creation-3.jpeg',
      'images/portfolio/visuel/chrono-impact/creation-4.jpeg',
    ]
  },
  {
    title: 'Laboratoire New Tech',
    category: 'Communication digitale',
    images: [
      'images/portfolio/visuel/new-tech/creation-1.jpeg',
      'images/portfolio/visuel/new-tech/creation-2.jpeg',
      'images/portfolio/visuel/new-tech/creation-3.jpeg',
      'images/portfolio/visuel/new-tech/creation-4.jpeg',
    ]
  }
]

const webProjects = [
  { title: 'Anicet Express', category: 'Site vitrine', image: 'images/portfolio/web/anicet-express.jpeg' },
  { title: 'Blind Parfum - Site 1', category: 'E-commerce', image: 'images/portfolio/web/blind1.jpeg' },
  { title: 'Blind Parfum - Site 2', category: 'Landing page', image: 'images/portfolio/web/blind2.jpeg' },
  { title: 'DIKAM', category: 'Site vitrine', image: 'images/portfolio/web/dikam.jpeg' },
]

export default function Portfolio() {
  const [ref, isInView] = useInView(0.1)
  const [activeTab, setActiveTab] = useState('visuel')
  const [lightbox, setLightbox] = useState(null)

  const currentItems = activeTab === 'visuel'
    ? visualProjects.flatMap(p => p.images.map((img, i) => ({
      title: p.title,
      category: p.category,
      image: img
    })))
    : webProjects

  return (
    <section id="portfolio" className="section portfolio" ref={ref}>
      <div className="container">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Nos réalisations</div>
          <h2 className="section-title">
            Un portfolio qui <span className="highlight">parle</span> pour nous
          </h2>
          <p className="section-subtitle">
            Découvrez quelques-unes de nos réalisations graphiques et web.
          </p>
        </motion.div>

        <motion.div
          className="portfolio-tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <button
            className={`portfolio-tab ${activeTab === 'visuel' ? 'active' : ''}`}
            onClick={() => setActiveTab('visuel')}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Palette size={18} /> Réalisations graphiques
          </button>
          <button
            className={`portfolio-tab ${activeTab === 'web' ? 'active' : ''}`}
            onClick={() => setActiveTab('web')}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Globe size={18} /> Réalisations web
          </button>
        </motion.div>

        <motion.div
          className="portfolio-grid"
          layout
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <AnimatePresence mode="wait">
            {currentItems.map((item, i) => (
              <motion.div
                key={`${activeTab}-${i}`}
                className="portfolio-item"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onClick={() => setLightbox(item.image)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, #1E1E1E, #0A0A0A)'
                    e.target.style.display = 'flex'
                    e.target.alt = item.title
                  }}
                />
                <div className="portfolio-overlay">
                  <div className="portfolio-overlay-content">
                    <h4>{item.title}</h4>
                    <p>{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button className="lightbox-close" onClick={() => setLightbox(null)}>×</button>
            <motion.img
              src={lightbox}
              alt="Portfolio"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
