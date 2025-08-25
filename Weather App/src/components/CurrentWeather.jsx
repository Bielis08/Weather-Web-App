import { useState, useEffect } from "react"

export function CurrentWeather({ city, setCurrent, setLocation, current, location, api_key }) {
  useEffect(() => {
    fetch(`https://api.weatherapi.com/v1/current.json?key=${api_key}&q=${city}&aqi=no`)
      .then(res => res.json())
      .then(response => {
        setCurrent(response.current)
        setLocation(response.location)
      }
      )
  }, [city])
  return (
    <main className='main'>
      <h1>El tiempo en {location ? location.name : '-'}, {location ? location.country : ''}</h1>
      <img src={current ? current.condition?.icon : null} />
      <section className='data_weather'>
        <p>Hace una temperatura de <span>{current ? current.temp_c : '-'} ºC, la sensación térmica es de <span>{current ? current.feelslike_c : '-'} ºC</span></span></p>
        <p>El cielo esta {current ? current.condition.text : '-'}</p>
      </section>
      <p>Última actualización: {current ? current.last_updated : '-'}</p>
    </main>
  )
}