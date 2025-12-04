/* Shared API helpers + pastel themes */

const API = {
  geocode: (name) =>
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`,

  forecast: (lat, lon) =>
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,weathercode&daily=weathercode,temperature_2m_max,temperature_2m_min&current_weather=true&timezone=auto`
};

/* Pastel theme mapping */
const WeatherThemes = {
  0:  {emoji:"☀️",text:"Clear", gradient:["#FFF7E6","#FFE8B5"]},
  1:  {emoji:"🌤️",text:"Mainly Clear",gradient:["#FCEFF5","#E6F5FF"]},
  2:  {emoji:"🌤️",text:"Partly Cloudy",gradient:["#EAF6FF","#F6EAF5"]},
  3:  {emoji:"☁️",text:"Cloudy",gradient:["#F0F2F8","#E8EAF6"]},
  61: {emoji:"🌧️",text:"Rain",gradient:["#DDEFFC","#D9EAF6"]},
  71: {emoji:"❄️",text:"Snow",gradient:["#E9F5FF","#F3FBFF"]},
  80: {emoji:"🌦️",text:"Showers",gradient:["#E8F6F3","#EDEAF8"]},
  95: {emoji:"⛈️",text:"Storm",gradient:["#F6EAF6","#E6F0FF"]},
};

function chooseTheme(code){
  return WeatherThemes[code] || WeatherThemes[2];
}

function applyGradient(grad){
  document.body.style.background = `linear-gradient(135deg, ${grad[0]}, ${grad[1]})`;
}

async function getCityData(city){
  const g = await fetch(API.geocode(city));
  const geo = await g.json();
  if(!geo.results) throw "City not found";

  const loc = geo.results[0];
  const f = await fetch(API.forecast(loc.latitude, loc.longitude));
  const forecast = await f.json();

  return {loc, forecast};
}
