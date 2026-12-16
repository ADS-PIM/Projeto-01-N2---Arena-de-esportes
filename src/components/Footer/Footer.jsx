import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <div className="footer">

        <div className="footer-content">

          <Link to="/" onClick={() => window.scrollTo(0, 0)} className="footer-logo-link" aria-label="Arena Brisa - página principal"><img src="/logo.png" alt="Arena Brisa" className="footer-logo"/></Link>

          <div className="footer-info">

            <p>© 2026 Arena Brisa</p>

            <p className="privacy">
              Privacidade e dados
            </p>

            <p className="slogan">
              FEITA PARA O SEU MOVIMENTO
            </p>


          </div>


        </div>

    </div>
  )
}

export default Footer