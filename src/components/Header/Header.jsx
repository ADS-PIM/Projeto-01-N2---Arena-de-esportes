import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import './Header.css'

const Header = () => {
  return (
    <div className="header">

        <Link to="/" className="header-logo-link"> 
        <img src="/logo.png" alt="Arena Brisa" className="header-logo" />
        </Link>

        <div className="navbar-links">
            <Link to="/">Início</Link>
            <Link to="/clima">Clima</Link>

            <Link to="/cadastro" className="btn-register">
                Quero me Cadastrar <FontAwesomeIcon icon={faArrowRight} transform={{ rotate: -45 }} aria-hidden="true" />
            </Link>
        </div>

    </div>
  )
}

export default Header
