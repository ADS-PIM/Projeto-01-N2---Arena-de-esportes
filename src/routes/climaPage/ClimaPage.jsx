import { useState, useEffect } from 'react'
import './ClimatePage.css'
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
    <div>ClimaPage</div>
  )
}

export default ClimaPage