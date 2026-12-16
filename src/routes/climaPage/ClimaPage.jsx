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
    faCircle,
    faTriangleExclamation
} from "@fortawesome/free-solid-svg-icons"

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



     const getCondicao = () => {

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
      if (clima.wheater_code >= 95) {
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

    }

  return (
    <div className="clima-page">
      
    </div>
  )
}

export default ClimaPage