import { useState, useEffect } from 'react'
import './ClimaPage.css'
import climaFetch from '../../axios/config';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faTemperatureHigh,
    faWind,
    faCloudRain,
    faCloudSun,
    faLocationDot,
    faTriangleExclamation
} from "@fortawesome/free-solid-svg-icons"

const ClimaPage = () => {

  const [clima, setClima] = useState(null)
  const [erro, setErro] = useState(false)

  useEffect(() => {
    const buscarClima = async () => {
      try {
        const response = await climaFetch.get(
          "forecast?latitude=-5.2711&longitude=-38.2736&current=precipitation,weather_code,temperature_2m,wind_speed_10m&timezone=auto"
        )

        setClima(response.data.current)
      } catch (error) {
        console.log(error)
        setErro(true)
      }
    }

    buscarClima()
  }, [])


  const getCondicao = () => {
    if (!clima) {
      return "Carregando...";
    }

    const codigo = clima.weather_code;

    if (codigo === 0) {
        return "Céu limpo";
    }

    if (codigo === 1) {
        return "Predominantemente limpo";
    }

    if (codigo === 2) {
        return "Parcialmente nublado";
    }

    if (codigo === 3) {
        return "Nublado";
    }

    if (codigo === 45 || codigo === 48) {
        return "Neblina";
    }

    if (codigo >= 51 && codigo <= 67) {
        return "Chuva";
    }

    if (codigo >= 80 && codigo <= 82) {
        return "Pancadas de chuva";
    }

    if (codigo >= 95) {
        return "Tempestade";
    }

    return "Outras condições";
  };

  const getRecomendacao = () => {
    if (!clima) {
      return "Aguarde enquanto buscamos as condições atuais.";
    }

    if (clima.weather_code >= 95) {
      return "Possibilidade de tempestade!. Evite atividades ao ar livre"
    }

    if (clima.precipitation > 0) {
      return "Há precipitação. Verifique as condições da quadra antes de iniciar a partida"
    }

    if (clima.wind_speed_10m >= 25) {
      return "Ventos fortes podem interferir nas jogadas. tenha atenção!"
    }

    if (clima.temperature_2m >= 32) {
      return "Temperatura elevada. Evite atividades intensas nos horários mais quentes e mantenha-se hidratado."
    }

    return "Condições favoráveis. Aproveite sua partida!";
  }

  return (
    <div className="clima-page">
      <div className="clima-banner">
        <h1>O CLIMA TAMBÉM FAZ PARTE DO JOGO.</h1>
        <p>Confira as condições climáticas antes de iniciar sua partida.</p>
        <div className="clima-location">
          <FontAwesomeIcon icon={faLocationDot} />
          <span>São João do Jaguaribe - CE</span>
        </div>
      </div>

      {erro && (
        <p className="clima-status">Não foi possível carregar o clima agora.</p>
      )}

      <div className="clima-introducao">
        <h2>Condições atuais</h2>
        <p>Prepare-se para o seu próximo jogo.</p>
      </div>

      <div className="clima-content">
        <div className="info">
          <FontAwesomeIcon icon={faTemperatureHigh} />
          <p>Temperatura</p>
          <h2>{clima?.temperature_2m.toFixed(1)}°C</h2>
          <p className="info-description">Temperatura do ar</p>
        </div>

        <div className="info">
          <FontAwesomeIcon icon={faWind} />
          <p>Velocidade do Vento</p>
          <h2>{clima?.wind_speed_10m.toFixed(1)} km/h</h2>
          <p className="info-description">Velocidade do vento</p>
        </div>

        <div className="info">
          <FontAwesomeIcon icon={faCloudRain} />
          <p>Precipitação</p>
          <h2>{clima?.precipitation.toFixed(1)} mm</h2>
          <p className="info-description">Precipitação atual</p>
        </div>

        <div className="info">
          <FontAwesomeIcon icon={faCloudSun} />
          <p>Condição Climática</p>
          <h2>{getCondicao()}</h2>
          <p className="info-description">Condição do céu</p>
        </div>
      </div>

      <div className="clima-recomendacao">
        <span className="clima-recomendacao-label">DICA DA ARENA BRISA</span>
        <div className="clima-recomendacao-conteudo">
          <FontAwesomeIcon icon={faTriangleExclamation} />
          <div>
            <h3>Recomendação aos atletas</h3>
            <p>{getRecomendacao()}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClimaPage