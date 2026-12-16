import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import './ModalidadeCard.css'

const ModalidadeCard = ({nome, img, descricao}) => {
  return (
    <div className="modalidade-card">
        <div className="modalidade-imagem">
            <img src={img} alt={nome} />
            <Link to="/cadastro" onClick={() => window.scrollTo(0, 0)} className="modalidade-botao" aria-label={`Cadastrar interesse em ${nome}`}>
                <FontAwesomeIcon icon={faArrowRight} transform={{ rotate: -45 }} aria-hidden="true" />
            </Link>
        </div>

        <h3>{nome}</h3>
        <p>{descricao}</p>
    </div>
  )
}

export default ModalidadeCard
