import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { mockup } from './mockup/mockup.js'

console.log(mockup.location.name)

const WEATHER_KEY_API = '18775d1e62144ec3852173019252408'
const city = 'Barcelona'

function getCurrentWheater(city) {

}

function App() {

  return (
    <>
      <header>
        <h1>Weather Web</h1>
        <h2>by Biel</h2>
      </header>
      <main>
        
      </main>
    </>
  )
}

export default App
