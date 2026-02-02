import { Cities } from "./cities.js"

function timeConvertion(timeStamp, cityName) {
  const cityInfo = Cities.find(tz => tz.city === cityName)
  
  if (!cityInfo) {
    throw new Error(`City "${cityName}" not found`)
  }
  
  return new Date(timeStamp).toLocaleString(cityInfo.locale, { 
    timeZone: cityInfo.timeZone 
  })
}

export { timeConvertion }
