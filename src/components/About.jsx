import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Target, Lightbulb, BarChart3, TrendingUp } from 'lucide-react'

export default function About() {
  const [ref, isInView] = useInView(0.15)

  const features = [
    {
      icon: <Target />,
      title: 'Expertise',
      desc: 'Des compétences pointues en communication digitale et développement web.'
    },
    {
      icon: <Lightbulb />,
      title: 'Créativité',
      desc: 'Des idées innovantes pour démarquer votre marque de la concurrence.'
    },
    {
      icon: <BarChart3 />,
      title: 'Stratégie',
      desc: 'Des plans d\'action concrets et mesurables pour votre croissance.'
    },
    {
      icon: <TrendingUp />,
      title: 'Résultats',
      desc: 'Un accompagnement orienté performance et retour sur investissement.'
    }
  ]

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container">
        <motion.div
          className="about-grid"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="section-label">À propos</div>
              <h2 className="section-title">
                Votre partenaire pour une{' '}
                <span className="highlight">transformation digitale</span> réussie
              </h2>
              <p className="section-subtitle">
                ARTIK STUDIO est une agence de communication et de développement digital
                qui accompagne les entreprises dans leur transformation numérique grâce
                à des stratégies concrètes et des solutions adaptées à leurs objectifs.
              </p>
              <p className="section-subtitle" style={{ marginTop: 16 }}>
                Nous ne créons pas simplement des visuels. Nous construisons des stratégies
                de communication qui augmentent votre chiffre d'affaires.
              </p>
            </motion.div>

            <div className="about-features">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  className="about-feature"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  <div className="about-feature-icon">{f.icon}</div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="about-image-wrapper"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="about-image-glow" />
            <div className="about-stats-card">
              <div className="about-stat">
                <div className="about-stat-number">50+</div>
                <div className="about-stat-label">Projets livrés</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-number">30+</div>
                <div className="about-stat-label">Clients actifs</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-number">100%</div>
                <div className="about-stat-label">Satisfaction client</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-number">3+</div>
                <div className="about-stat-label">Années d'expertise</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
