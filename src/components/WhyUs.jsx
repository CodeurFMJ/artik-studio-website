import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Target, Wrench, Handshake, Rocket, Eye, DollarSign } from 'lucide-react'

const reasons = [
  {
    icon: <Target />,
    title: 'Approche orientée résultats',
    desc: 'Chaque action est pensée pour maximiser votre retour sur investissement.'
  },
  {
    icon: <Wrench />,
    title: 'Solutions sur mesure',
    desc: 'Des stratégies et outils personnalisés selon vos besoins spécifiques.'
  },
  {
    icon: <Handshake />,
    title: 'Accompagnement personnalisé',
    desc: 'Un interlocuteur dédié qui comprend votre vision et vos objectifs.'
  },
  {
    icon: <Rocket />,
    title: 'Innovation permanente',
    desc: 'Nous utilisons les dernières technologies et tendances du marché.'
  },
  {
    icon: <Eye />,
    title: 'Vision stratégique',
    desc: 'Une vision globale qui aligne communication, technologie et business.'
  },
  {
    icon: <DollarSign />,
    title: 'Retour sur investissement',
    desc: 'Des résultats concrets et mesurables pour votre entreprise.'
  }
]

export default function WhyUs() {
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
          <div className="section-label" style={{ justifyContent: 'center' }}>Pourquoi nous choisir</div>
          <h2 className="section-title">
            Ce qui nous <span className="highlight">différencie</span>
          </h2>
          <p className="section-subtitle">
            Nous ne sommes pas une simple agence. Nous sommes votre partenaire de croissance.
          </p>
        </motion.div>

        <div className="whyus-grid">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              className="whyus-card"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
            >
              <div className="whyus-icon">{reason.icon}</div>
              <h4>{reason.title}</h4>
              <p>{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
