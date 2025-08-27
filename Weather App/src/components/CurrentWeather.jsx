import { useEffect } from "react"
import { getCurrentWeather } from "../logic/fetching"
import { getFormatedCurrentData } from "../logic/formating"

export function CurrentWeather({ city, setCurrent, setLocation, current, location }) {
  useEffect(() => {
    getCurrentWeather(city, setCurrent, setLocation)
  }, [city, setCurrent, setLocation])

  let [ temp, cityLocation, feelsLike, conditionIcon, lastUpdate ] = getFormatedCurrentData(current, location)

  return (
    <main>
      <section className="current_weather">
        <div>
          <span className="temp"><span className="tempNum">{temp}</span> ºC</span>
          <h1>{cityLocation}</h1>
          <span className="sensation">Sensación térmica de <span>{feelsLike} ºC</span></span>
        </div>
        <img src={conditionIcon} />
      </section>
      <span className="info_time">Última actualización: {lastUpdate}</span>
    </main>
  )
}