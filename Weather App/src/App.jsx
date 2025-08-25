import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { mockup } from './mockup/mockup.js'

const WEATHER_KEY_API = '18775d1e62144ec3852173019252408'
const city = 'Barcelona'


function App() {

  const [ city, setCity ] = useState('Barcelona')
  const [ current, setCurrent ] = useState()
  const [ location, setLocation ] = useState()

  useEffect(() => {
    fetch(`https://api.weatherapi.com/v1/current.json?key=${WEATHER_KEY_API}&q=${city}&aqi=no`)
      .then(res => res.json())
      .then(response => {
        setCurrent(response.current)
        setLocation(response.location)
      }
      )
  }, [city])

  const handelSubmit = () => {
    event.preventDefault()
    const newCity = event.target.city.value
    setCity(newCity)
  }

  return (
    <>
      <header>
        <h1>Weather Web</h1>
        <h2>by Biel</h2>
        <form onSubmit={handelSubmit} className='form'>
          <input name='city' type="text" placeholder='Bilbao, Barcelona, Madrid...' />
          <button type='submit'>Ver Tiempo</button>
        </form>
      </header>
      <main className='main'>
        <h1>El tiempo en {location ? location.name : '-'}, {location ? location.country : ''}</h1>
        <img src={current ? current.condition?.icon : null} />
        <section className='data_weather'>
          <p>Hace una temperatura de <span>{current ? current.temp_c : '-'} ºC, la sensación térmica es de <span>{current ? current.feelslike_c : '-'} ºC</span></span></p>
          <p>El cielo esta {current ? current.condition.text : '-'}</p>
        </section>
        <p>Última actualización: {current ? current.last_updated : '-'}</p>
      </main>
    </>
  )
}

export default App
