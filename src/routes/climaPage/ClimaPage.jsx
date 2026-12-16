import { useState, useEffect } from 'react'
import './ClimaPage.css'
import climaFetch from '../../axios/config';


const ClimaPage = () => {

  const [clima, setClima] = useState(null)
  const [erro, setErro] = useState(false)

  const getClima = async () => {
      try {
        const response = await climaFetch.get(
          "forecast?latitude=-5.2711&longitude=-38.2736&current=precipitation,weather_code,temperature_2m,wind_speed_10m&timezone=auto"
        )

        setClima(response.data.current)

      } catch (error){
        console.log(error)
        setErro(true)
  }
}

  useEffect(() => {
      getClima()
    }, [])

    const getRecomendacao = () => {
      if (clima.wheater_code >= 95) {
        return "Possibilidade de tempestade!. Evite atividade ao ar livre"
      }
      if (clima.precipitation > 0) {
        return "Há precipitação!"
      }
      if (clima.wind_speed_10m >= 25) {
        return "Ventos fortes!"
      }
      if (clima.temperature_2m >= 30) {
        return "Temperatura elevada"
      }

    }

  return (
    <div className="clima-page">
      <h1>Condições climáticas</h1>
      <h2>São João do jaguaribe</h2>

      {erro ? (
        <p>Erro ao carregar as informações climáticas.</p>
      ) : clima === null ?(
          <p>Carregando...</p>
      ) : (
        <div className="clima-content">
          <div className="clima-card">
            <h3>Temperatura</h3>
            <p>{clima.temperature_2m} °C</p>
          </div>

          <div className="clima-card">
            <h3>Precipitações</h3>
            <p>{clima.precipitation} mm</p>
          </div>

          <div className="clima-recommendation">
            <h3>Recomendação aos atletas</h3>
            <p>{getRecomendacao()}</p>
          </div>

        </div>
      )}
    </div>
  )
}

export default ClimaPage