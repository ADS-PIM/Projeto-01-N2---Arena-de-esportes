import axios from "axios";

const climaFetch = axios.create({
    baseURL: "http://api.open-meteo.com/v1"
})

export default climaFetch