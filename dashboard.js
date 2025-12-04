let savedCities = JSON.parse(localStorage.getItem("cities") || "[]");
const cityGrid = document.getElementById("cityGrid");
const addForm = document.getElementById("addForm");
const cityInput = document.getElementById("cityInput");

async function loadDashboard(){
  cityGrid.innerHTML = "";

  for(const city of savedCities){
    try{
      const {loc, forecast} = await getCityData(city);
      const cw = forecast.current_weather;
      const theme = chooseTheme(cw.weathercode);

      const card = document.createElement("div");
      card.className = "city-card glass-card";
      card.innerHTML = `
        <h3>${loc.name}, ${loc.country}</h3>
        <div style="font-size:40px">${theme.emoji}</div>
        <div style="font-size:24px;font-weight:800">${cw.temperature}°C</div>
        <p>${theme.text}</p>

        <button onclick="openCity('${loc.name}')">View</button>
        <button onclick="removeCity('${loc.name}')">Remove</button>
      `;
      cityGrid.appendChild(card);
    }catch{
      // skip error
    }
  }
}

function openCity(name){
  window.location.href = `city.html?city=${encodeURIComponent(name)}`;
}
function removeCity(name){
  savedCities = savedCities.filter(c => c.toLowerCase() !== name.toLowerCase());
  localStorage.setItem("cities", JSON.stringify(savedCities));
  loadDashboard();
}

addForm.addEventListener("submit", e=>{
  e.preventDefault();
  const city = cityInput.value.trim();
  if(city && !savedCities.includes(city)){
    savedCities.push(city);
    localStorage.setItem("cities", JSON.stringify(savedCities));
    cityInput.value="";
    loadDashboard();
  }
});

loadDashboard();
