const cityInput = document.querySelector('.city-input')
const searchBtn = document.querySelector('.search-icon')
const notFoundSection = document.querySelector('.not-found')
const searchCitySection = document.querySelector('.search-city')
const weatherInfoSection = document.querySelector('.weather-info')
const countryTxt = document.getElementById('country-name')
const date = document.querySelector('.date')
const tempTxt = document.getElementById('city-temp')
const conditionTxt = document.getElementById('city-condition')
const humidityValue = document.querySelector('.humidity-value')
const windValue = document.querySelector('.wind-value')
const weatherImg = document.querySelector('.weather-img')
const forecastContainer = document.querySelector('.forecast-container')

searchBtn.addEventListener('click',()=>{
  if (cityInput.value.trim() != '') {
    updateWeatherInfo(cityInput.value)
    cityInput.value = ''
    cityInput.blur()
  }
})
cityInput.addEventListener('keydown',(e)=>{
  if (e.key == 'Enter' && cityInput.value.trim() != '') {
    updateWeatherInfo(cityInput.value)
    cityInput.value = ''
    cityInput.blur()
  }
})
async function getFetchData(endPoint,city) {
  const apiUrl =`https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=1317a3760e86254ab70d43a8945865e9&units=metric` 
  const response = await fetch(apiUrl)
  return response.json()
}
function getWeatherIcon(id) {
  if (id <= 232) return 'thunderstorm.svg'
  if (id <= 321) return 'drizzle.svg'
  if (id <= 531) return 'rain.svg'
  if (id <= 622) return 'snow.svg'
  if (id <= 781) return 'atmosphere.svg'
  if (id <= 800) return 'clear.svg'
  else return 'clouds.svg'
}
function getCurrentDate(){
  const currentDate = new Date ()
  const options = {
    weekday:'short',
    day:'2-digit',
    month:'short',
  }
  return currentDate.toLocaleDateString('en-GB',options)
}
async function updateWeatherInfo(city){
  const weatherData = await getFetchData('weather',city)
  if (weatherData.cod != 200 ) {
    showDisplaySection(notFoundSection)
    return
  }
  const {
    name : country,
    main : {temp,humidity},
    weather : [{id,main}],
    wind : {speed}
  } = weatherData

  countryTxt.textContent = country
  tempTxt.textContent = Math.round(temp) + '°C'
  conditionTxt.textContent = main 
  humidityValue.textContent = humidity +'%'
  windValue.textContent = speed + 'M/s'
  date.textContent = getCurrentDate()

  weatherImg.src = `images/assets/weather/${getWeatherIcon(id)}`
  await updateForecastInfo(city)
  showDisplaySection(weatherInfoSection)
}

async function updateForecastInfo(city) {
  const forecastsDate = await getFetchData('forecast',city)
  const timeTaken = '12:00:00'
  const todayDate = new Date().toISOString().split('T')[0]
  forecastContainer.innerHTML = ''
  forecastsDate.list.forEach(forecastsWeather => {
    if (forecastsWeather.dt_txt.includes(timeTaken) && 
    !forecastsWeather.dt_txt.includes(todayDate)) {
      updateForecastBox(forecastsWeather)
    }
  })
}
function updateForecastBox(weatherData) {
  const {
    dt_txt : date,
    weather : [{id}],
    main : {temp}
  } = weatherData
  const dateTaken = new Date(date)
  const dateOption = {
    day : '2-digit',
    month : 'short',
  }
  const dateResult = dateTaken.toLocaleDateString('en-US',dateOption)
  const forecastItem = `
    <div class="forecast-box d-flex flex-column align-items-center gap-1">
      <h5 class="forecast-date normal-text">${dateResult}</h5>
      <img src="images/assets/weather/${getWeatherIcon(id)}"class="forecast-img">
      <h5 class="forecast-temp">${Math.round(temp)}°C</h5>
    </div>`
    forecastContainer.insertAdjacentHTML("beforeend",forecastItem)
}

function showDisplaySection(section) {
[weatherInfoSection,searchCitySection,notFoundSection]
.forEach(section => section.classList.add('d-none'))

section.classList.remove('d-none')
}