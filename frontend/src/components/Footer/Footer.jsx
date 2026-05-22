import { useState } from 'react'
import Button from '../Button/Button'

function Footer({ onNewsletter }) {
  const [email, setEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onNewsletter(email)
    if (email) setEmail('')
  }

  return (
    <footer className="site-footer" id="footer">
      <section className="newsletter-panel">
        <div>
          <span className="mail-icon">✉</span>
          <div>
            <h3>Join our newsletter</h3>
            <p>Get updates on new arrivals and exclusive offers.</p>
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            placeholder="Enter your email"
            aria-label="Email address"
          />
          <Button type="submit" variant="dark">Subscribe</Button>
        </form>
      </section>

      <section className="footer-promise">
        <article>
          <span>✧</span>
          <div>
            <strong>Sustainable Fashion</strong>
            <small>Ethical choices for a better tomorrow.</small>
          </div>
        </article>
        <article>
          <span>☯</span>
          <div>
            <strong>Timeless Design</strong>
            <small>Styles that never go out of fashion.</small>
          </div>
        </article>
        <article>
          <span>♡</span>
          <div>
            <strong>Made for You</strong>
            <small>Crafted with care, just for you.</small>
          </div>
        </article>
      </section>

      <div className="footer-bottom">
        <a href="https://www.qubnixtechnology.com/" target="_blank" rel="noreferrer">
          Qubnix Technology
        </a>
        <nav className="social-links" aria-label="Qubnix social links">
          <a href="https://youtube.com/@dhaneshd5?si=o5fRSLeGNO-3vfxy" target="_blank" rel="noreferrer" aria-label="YouTube">
            ▶
          </a>
          <a href="https://www.instagram.com/qubnixtech?igsh=MTAxdXF1MHZhdDlpdg==" target="_blank" rel="noreferrer" aria-label="Instagram">
            ◎
          </a>
          <a href="https://www.linkedin.com/company/alpha-tech-gateway/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            in
          </a>
          <a href="https://www.facebook.com/share/18VjiTjDkP/" target="_blank" rel="noreferrer" aria-label="Facebook">
            f
          </a>
          <a href="https://maps.app.goo.gl/Du8qBFG4ntYhd7hf7" target="_blank" rel="noreferrer" aria-label="Google Maps">
            ⌖
          </a>
        </nav>
        <span>Premium clothing for men, women, and kids.</span>
      </div>
    </footer>
  )
}

export default Footer
