const apiKey = '18775d1e62144ec3852173019252408'

export function getCurrentWeather(city, setCurrent, setLocation) {
    fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`)
      .then(res => res.json())
      .then(response => {
        setCurrent(response.current)
        setLocation(response.location)
      }
    )
}