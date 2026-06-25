import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react'

export default function Contact({ whatsappUrl }) {
  const [ref, isInView] = useInView(0.1)
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `Bonjour ARTIK STUDIO, je souhaite obtenir plus d'informations concernant vos services.\n\n` +
      `Nom: ${form.name}\n` +
      `Entreprise: ${form.company}\n` +
      `Téléphone: ${form.phone}\n` +
      `Service recherché: ${form.service}\n` +
      `Message: ${form.message}`
    )
    window.open(`${whatsappUrl}?text=${msg}`, '_blank')
  }

  const services = [
    'Stratégie de communication',
    'Community Management',
    'Publicité digitale',
    'Création de visuels',
    'Création de sites web',
    'Systèmes de gestion',
    'Branding & Identité visuelle',
    'Conseil en marketing digital'
  ]

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className="container">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Contact</div>
          <h2 className="section-title">
            Prêt à <span className="highlight">transformer</span> votre business ?
          </h2>
          <p className="section-subtitle">
            Discutons de votre projet et trouvons ensemble la meilleure stratégie pour votre entreprise.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 8 }}>
              Parlons de votre projet
            </h3>
            <p style={{ color: 'var(--gray-muted)', fontSize: '0.95rem', lineHeight: 1.7 }}>
              Que vous ayez besoin d'une stratégie complète ou d'un service spécifique,
              nous sommes là pour vous accompagner.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-info-icon"><Phone /></div>
                <div className="contact-info-text">
                  <h5>Téléphone</h5>
                  <p>+237 687 24 02 09</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><Mail /></div>
                <div className="contact-info-text">
                  <h5>Email</h5>
                  <p>franckmevaa21@gmail.com</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><MessageCircle /></div>
                <div className="contact-info-text">
                  <h5>WhatsApp</h5>
                  <p>+237 687 24 02 09</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><MapPin /></div>
                <div className="contact-info-text">
                  <h5>Localisation</h5>
                  <p>Cameroun</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Nom complet</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Votre nom"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-company">Entreprise</label>
                <input
                  type="text"
                  id="contact-company"
                  name="company"
                  placeholder="Votre entreprise"
                  value={form.company}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-phone">Téléphone</label>
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  placeholder="+237 6XX XXX XXX"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-service">Service recherché</label>
                <select
                  id="contact-service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Sélectionner un service</option>
                  {services.map((s, i) => (
                    <option key={i} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Décrivez votre projet..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              <MessageCircle size={20} /> Envoyer via WhatsApp
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
