import { useState, useEffect } from "react"

export function ForecastWeather({ city, api_key }) {
  useEffect(() => {
    fetch(`http://api.weatherapi.com/v1/forecast.json?key=${api_key}&q=${city}&days=3&aqi=no&alerts=no`)
      .then(res => res.json())
      .then(response => {
        console.log(response)
      }
      )
  }, [city])
  return (
    <section>
        
    </section>
  )
}