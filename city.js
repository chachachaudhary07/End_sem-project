const params = new URLSearchParams(window.location.search);
const cityName = params.get("city");

const hero = document.getElementById("hero");
const hourlyList = document.getElementById("hourlyList");
const weeklyList = document.getElementById("weeklyList");

async function loadCity(){
  const {loc, forecast} = await getCityData(cityName);
  const cw = forecast.current_weather;
  const theme = chooseTheme(cw.weathercode);

  applyGradient(theme.gradient);

  /* HERO */
  hero.innerHTML = `
    <div>
      <div class="temp">${cw.temperature}°C</div>
      <div>${theme.text}</div>
      <div>${loc.name}, ${loc.country}</div>
    </div>
    <div class="weather-icon">${theme.emoji}</div>
  `;

  /* Hourly */
  hourlyList.innerHTML = "";
  const hourly = forecast.hourly;
  for(let i=0;i<12;i++){
    const t = hourly.time[i];
    const d = new Date(t);
    const code = hourly.weathercode[i];
    const th = chooseTheme(code);

    const el = document.createElement("div");
    el.className = "hourly-item";
    el.innerHTML = `
      <div>${d.getHours()}:00</div>
      <div style="font-size:22px">${th.emoji}</div>
      <div>${hourly.temperature_2m[i]}°C</div>
    `;
    hourlyList.appendChild(el);
  }

  /* Weekly (5-day, Clean Option A) */
  weeklyList.innerHTML = "";
  const daily = forecast.daily;

  for(let i=0;i<5;i++){
    const d = new Date(daily.time[i]);
    const day = d.toLocaleDateString(undefined,{weekday:'short'});
    const card = document.createElement("div");
    const code = daily.weathercode[i];
    const th = chooseTheme(code);

    card.className = "week-card";
    card.innerHTML = `
      <div>${day}</div>
      <div style="font-size:28px">${th.emoji}</div>
      <div>${daily.temperature_2m_max[i]}°C / ${daily.temperature_2m_min[i]}°C</div>
    `;
    weeklyList.appendChild(card);
  }
}

loadCity();
