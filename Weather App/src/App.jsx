import { useEffect, useState } from 'react'
import './App.css'
import { CurrentWeather } from './components/CurrentWeather.jsx'

function App() {
  const [ city, setCity ] = useState(localStorage.getItem("city"))
  const [ current, setCurrent ] = useState()
  const [ location, setLocation ] = useState()

  useEffect(() => {
    if (city != null) {
      window.localStorage.removeItem("city")
      window.localStorage.setItem("city", city)
    }
    else {
      setCity('Barcelona')
    }
  }, [city])

  const handelSubmit = () => {
    event.preventDefault()
    const newValue = event.target.city.value
    setCity(newValue)
  }

  return (
    <>
      <header>
        <h1>Weather Web</h1>
        <h2>by Biel</h2>
        <form onSubmit={handelSubmit} className='form'>
          <input id='input' name='city' type="text" list='cities' placeholder='Bilbao, Barcelona, Madrid...' />
          <datalist id='cities'>
            
          </datalist>
          <button id='submit' type='submit'>Ver Tiempo</button>
        </form>
      </header>
      <CurrentWeather city={city} setCurrent={setCurrent} setLocation={setLocation} current={current} location={location}/>
    </>
  )
}

export default App
