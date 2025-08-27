export function getFormatedCurrentData(current, location) {
  let temp = current ? current.temp_c : '-'
  let cityLocation = `${location ? location.name : '-'}, ${location && location.name != location.region ? `${location.region}, ` : ''}${location ? location.country : ''}`
  let feelsLike = current ? current.feelslike_c : '-'
  let conditionIcon = current ? current.condition?.icon : null
  let lastUpdate = current ? current.last_updated : '-'

  return [ temp, cityLocation, feelsLike, conditionIcon, lastUpdate ]
}