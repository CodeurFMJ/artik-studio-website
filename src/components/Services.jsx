import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Radio, Share2, Megaphone, Palette, Globe, Settings } from 'lucide-react'

const services = [
  {
    icon: <Radio />,
    title: 'Stratégie de communication',
    desc: 'Audit digital complet, plan de communication personnalisé et accompagnement stratégique pour maximiser votre impact.',
    tags: ['Audit digital', 'Plan de communication', 'Accompagnement']
  },
  {
    icon: <Share2 />,
    title: 'Community Management',
    desc: 'Gestion professionnelle de vos réseaux sociaux, création de contenu engageant et développement de votre communauté.',
    tags: ['Gestion Facebook', 'Création de contenu', 'Engagement']
  },
  {
    icon: <Megaphone />,
    title: 'Publicité digitale',
    desc: 'Campagnes Facebook Ads et Instagram Ads performantes pour générer des prospects qualifiés et augmenter vos ventes.',
    tags: ['Facebook Ads', 'Instagram Ads', 'Génération de prospects']
  },
  {
    icon: <Palette />,
    title: 'Création de visuels',
    desc: 'Affiches, flyers, branding et identité visuelle complète pour une image professionnelle qui marque les esprits.',
    tags: ['Affiches', 'Flyers', 'Branding', 'Identité visuelle']
  },
  {
    icon: <Globe />,
    title: 'Création de sites web',
    desc: 'Sites vitrines, e-commerce et landing pages optimisés pour convertir vos visiteurs en clients.',
    tags: ['Sites vitrines', 'E-commerce', 'Landing pages']
  },
  {
    icon: <Settings />,
    title: 'Systèmes de gestion',
    desc: 'Logiciels de gestion sur mesure : réservation, stocks, écoles, centres de santé. Des solutions qui font gagner du temps.',
    tags: ['Gestion stocks', 'Réservation', 'Gestion écoles', 'Santé']
  }
]

export default function Services() {
  const [ref, isInView] = useInView(0.1)

  return (
    <section id="services" className="section" ref={ref}>
      <div className="container">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Nos services</div>
          <h2 className="section-title">
            Des solutions <span className="highlight">complètes</span> pour votre croissance
          </h2>
          <p className="section-subtitle">
            De la stratégie à l'exécution, nous proposons un accompagnement complet
            pour développer votre présence digitale et augmenter votre chiffre d'affaires.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, i) => (
            <motion.div
              key={i}
              className="service-card"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <div className="service-tags">
                {service.tags.map((tag, j) => (
                  <span key={j} className="service-tag">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
