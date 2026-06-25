import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Hervé bayanack.',
    company: 'BH Consulting SARL',
    text: 'ARTIK STUDIO a transformé notre image de marque. Leur créativité et leur professionnalisme sont exceptionnels. Nos clients nous reconnaissent instantanément grâce à notre nouvelle identité visuelle.',
    initials: 'JP'
  },
  {
    name: 'Brenda.',
    company: 'Blind Parfum',
    text: 'Grâce à ARTIK STUDIO, notre présence en ligne a considérablement augmenté. Les visuels de nos produits sont magnifiques et nos ventes ont progressé de manière significative.',
    initials: 'MN'
  },
  {
    name: 'Eloundou Jean Michel.',
    company: 'Chrono Impact',
    text: 'L\'équipe d\'ARTIK STUDIO comprend parfaitement nos besoins. Leur approche stratégique et leur capacité d\'exécution nous ont permis de développer notre service de livraison rapidement.',
    initials: 'PT'
  }
]

export default function Testimonials() {
  const [ref, isInView] = useInView(0.1)

  return (
    <section className="section" ref={ref}>
      <div className="container">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Témoignages</div>
          <h2 className="section-title">
            Ce que nos <span className="highlight">clients</span> disent de nous
          </h2>
          <p className="section-subtitle">
            La satisfaction de nos clients est notre meilleure carte de visite.
          </p>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="testimonial-card"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            >
              <div className="testimonial-stars">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="testimonial-star" size={16} fill="currentColor" />
                ))}
              </div>
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div className="testimonial-author-info">
                  <h5>{t.name}</h5>
                  <p>{t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
