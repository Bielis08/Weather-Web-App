import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { mockup } from './mockup/mockup.js'

const WEATHER_KEY_API = '18775d1e62144ec3852173019252408'
const city = 'Barcelona'

const current = mockup.current
const location = mockup.location


function App() {

  return (
    <>
      <header>
        <h1>Weather Web</h1>
        <h2>by Biel</h2>
      </header>
      <main className='main'>
        <h1>El tiempo en {location.name}</h1>
        <img src={current.condition.icon} />
        <section className='data_weather'>
          <p>Hace una temperatura de <span>{current.temp_c} ºC, la sensación térmica es de <span>{current.feelslike_c} ºC</span></span></p>
          <p>El cielo esta {current.condition.text}</p>
        </section>
        <p>Última actualización: {current.last_updated}</p>
      </main>
    </>
  )
}

export default App
