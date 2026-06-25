import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { MessageCircle } from 'lucide-react'

export default function CtaBanner({ whatsappUrl }) {
  const [ref, isInView] = useInView(0.2)

  return (
    <section className="cta-banner" ref={ref}>
      <div className="cta-banner-bg">
        <div className="cta-banner-glow" />
      </div>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2>
            Votre entreprise mérite une stratégie qui{' '}
            <span className="highlight">produit des résultats.</span>
          </h2>
          <p>
            Ne laissez pas votre communication au hasard. Travaillons ensemble pour
            construire une présence digitale qui génère des résultats concrets.
          </p>
          <div className="cta-buttons">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle size={20} /> Parler à un expert
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Demander un devis →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
