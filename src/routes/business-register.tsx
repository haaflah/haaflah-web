import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import emailjs from '@emailjs/browser'
import { ArrowRight, Check, ChevronDown, HeartHandshake, MessageCircle, Store } from 'lucide-react'

export const Route = createFileRoute('/business-register')({
  head: () => ({
    meta: [
      { title: 'Register your business | Haaflah' },
      {
        name: 'description',
        content:
          'Tell Haaflah about your business and the challenge you want to solve with practical, open-source software.',
      },
    ],
  }),
  component: BusinessRegisterPage,
})

function BusinessRegisterPage() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitError('')

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setSubmitError('Business registration is not configured yet. Please try again later.')
      return
    }

    setIsSubmitting(true)

    try {
      await emailjs.sendForm(serviceId, templateId, event.currentTarget, { publicKey })
      setSubmitted(true)
    } catch {
      setSubmitError('We could not send your application. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <main className="business-register-page is-submitted">
        <section className="register-success business-register-success grain-texture">
          <div className="register-success-mark">
            <Check size={28} strokeWidth={2.5} />
          </div>
          <p className="register-kicker">Application received!</p>
          <h1>You’re one step closer to growing your business.</h1>
          <p className="register-success-copy">
            Thank you for applying to the Haaflah Business Empowerment Programme.
            We’ve successfully received your application. As we review submissions,
            join the official Haaflah Business WhatsApp Group to receive application
            updates, follow-up information, important announcements, and details
            about the next steps.
            Joining the group helps you stay informed throughout the process.
          </p>
          <div className="register-success-actions">
            <a
              href="https://chat.whatsapp.com/GG6ctmvnikd4bu5E4yQiiy?s=cl&p=a&iam=2"
              className="register-secondary-action"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} /> Join the WhatsApp Group
            </a>
            <Link to="/" className="register-secondary-action">
              Back to Haaflah <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="business-register-page">
      <section className="business-register-hero grain-texture">
        <div className="business-register-hero-inner">
          <Link to="/" className="register-back-link">
            <span aria-hidden="true">←</span> Haaflah
          </Link>

          <div className="business-register-hero-grid">
            <div className="business-register-intro">
              <p className="register-kicker">
                <HeartHandshake size={15} /> Built with businesses
              </p>
              <h1>Your next business breakthrough starts with a conversation.</h1>
              <p>
                Share what is slowing your business down. We pair real needs
                with Haaflah teams building useful, open-source software.
              </p>
            </div>

            <aside className="business-register-process" aria-label="What happens next">
              <p className="business-register-process-label">A practical path forward</p>
              <ol>
                <li>
                  <span>01</span>
                  <div><strong>Tell us about your business</strong><small>Share your goals and biggest bottleneck.</small></div>
                </li>
                <li>
                  <span>02</span>
                  <div><strong>Explore the challenge together</strong><small>We’ll follow up to learn what would help.</small></div>
                </li>
                <li>
                  <span>03</span>
                  <div><strong>Find a fit for the programme</strong><small>We’ll discuss a useful, achievable next step.</small></div>
                </li>
              </ol>
            </aside>
          </div>
        </div>
      </section>

      <section className="business-register-form-section">
        <div className="register-form-heading">
          <div>
            <p className="register-kicker">Business application</p>
            <h2>Tell us where you need a hand.</h2>
          </div>
          <span className="register-required-note">* Required</span>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <input type="hidden" name="registrationType" value="SME / business" />

          <div className="register-section-rule">
            <span>01 / Your business</span>
          </div>
          <div className="register-role-fields">
            <div className="register-field-grid">
              <label className="register-field">
                <span>Business name <b>*</b></span>
                <input name="businessName" type="text" autoComplete="organization" required />
              </label>
              <label className="register-field">
                <span>Your name <b>*</b></span>
                <input name="contactName" type="text" autoComplete="name" required />
              </label>
            </div>

            <div className="register-field-grid">
              <label className="register-field">
                <span>Work email <b>*</b></span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label className="register-field">
                <span>Phone or WhatsApp <b>*</b></span>
                <input name="phone" type="tel" autoComplete="tel" required />
              </label>
            </div>

            <div className="register-field-grid">
              <label className="register-field">
                <span>Industry <b>*</b></span>
                <span className="register-select-wrap">
                  <select name="industry" defaultValue="" required>
                    <option value="" disabled>Select an industry</option>
                    <option value="Agriculture and food">Agriculture and food</option>
                    <option value="Commerce and retail">Commerce and retail</option>
                    <option value="Education">Education</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Hospitality">Hospitality</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Professional services">Professional services</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown size={17} />
                </span>
              </label>
              <label className="register-field">
                <span>Business location <b>*</b></span>
                <input
                  name="location"
                  type="text"
                  placeholder="City, state"
                  autoComplete="address-level2"
                  required
                />
              </label>
            </div>

            <label className="register-field">
              <span>Website or social profile <em>Optional</em></span>
              <input name="website" type="url" placeholder="https://" />
            </label>

            <label className="register-field">
              <span>What does your business do? <b>*</b></span>
              <textarea
                name="businessDescription"
                rows={3}
                placeholder="Tell us what you offer and who you serve."
                required
              />
            </label>
          </div>

          <div className="register-section-rule">
            <span>02 / The opportunity</span>
          </div>
          <div className="register-role-fields">
            <label className="register-field">
              <span>What is the biggest challenge you want to solve? <b>*</b></span>
              <textarea
                name="challenge"
                rows={4}
                placeholder="For example: managing orders, tracking inventory, or reaching customers."
                required
              />
            </label>
            <label className="register-field">
              <span>What would a successful solution make possible? <b>*</b></span>
              <textarea
                name="desiredOutcome"
                rows={3}
                placeholder="Describe the change you would like to see."
                required
              />
            </label>
          </div>

          <label className="business-register-consent">
            <input type="checkbox" name="contactConsent" value="Yes" required />
            <span>
              Haaflah may contact me about this application and follow-up
              conversations. <b>*</b>
            </span>
          </label>

          <div className="register-form-footer">
            <p>
              Applying is a first conversation, not a commitment to take part
              in a project.
            </p>
            <button type="submit" className="register-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending application...' : 'Send business application'}
              {!isSubmitting && <ArrowRight size={17} />}
            </button>
          </div>
          {submitError && <p className="register-submit-error" role="alert">{submitError}</p>}
        </form>

        <div className="business-register-note">
          <Store size={17} />
          <p>Have a question first? <Link to="/">Learn more about Haaflah</Link>.</p>
        </div>
      </section>
    </main>
  )
}
