import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'

const steps = [
  {
    num: '01',
    title: 'Analyse',
    desc: 'Nous étudions votre marché, vos concurrents et vos objectifs pour comprendre vos besoins.'
  },
  {
    num: '02',
    title: 'Stratégie',
    desc: 'Nous élaborons un plan d\'action personnalisé et des solutions adaptées à vos enjeux.'
  },
  {
    num: '03',
    title: 'Mise en œuvre',
    desc: 'Nous déployons les solutions avec rigueur, créativité et un souci constant du détail.'
  },
  {
    num: '04',
    title: 'Croissance',
    desc: 'Nous mesurons les résultats et optimisons en continu pour maximiser votre ROI.'
  }
]

export default function Methodology() {
  const [ref, isInView] = useInView(0.15)

  return (
    <section className="section methodology" ref={ref}>
      <div className="container">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Notre méthodologie</div>
          <h2 className="section-title">
            Un processus <span className="highlight">éprouvé</span> en 4 étapes
          </h2>
          <p className="section-subtitle">
            Une approche structurée et transparente pour garantir le succès de chaque projet.
          </p>
        </motion.div>

        <div className="methodology-timeline">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="methodology-step"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            >
              <div className="methodology-step-number">{step.num}</div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
