import { useEffect, useState } from 'react'
import './App.css'
import { CurrentWeather } from './components/CurrentWeather.jsx'
import { ForecastWeather } from './components/ForecastWeather.jsx'
import { mockup } from './mockup/mockup.js'

const WEATHER_KEY_API = '18775d1e62144ec3852173019252408'
const city = 'Barcelona'


function App() {

  const [ city, setCity ] = useState('Barcelona')
  const [ current, setCurrent ] = useState()
  const [ location, setLocation ] = useState()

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
      <CurrentWeather api_key={WEATHER_KEY_API} city={city} setCurrent={setCurrent} setLocation={setLocation} current={current} location={location}/>
      <ForecastWeather city={city} api_key={WEATHER_KEY_API} />
    </>
  )
}

export default App
