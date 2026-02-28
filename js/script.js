const apiKey = "dd73b999df80498abdb212025261602";
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();

    if (city) {
      getWeather(city);
    }

    console.log("Apertou Enter");
  }
});
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  console.log("Clicou!");

  if (city) {
    getWeather(city);
  }
});
async function getWeather(city) {
  try {
    weatherResult.innerHTML = "<p>Carregando...</p>";
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&lang=pt`,
    );
    if (!response.ok) {
      throw new Error("Cidade não encontrada");
    }
    const data = await response.json();
    showWeather(data);
  } catch (error) {
    weatherResult.innerHTML = `<p>${error.message}</p>`;
  }
}
function showWeather(data) {
  weatherResult.innerHTML = `
    <h2>${data.location.name}</h2>
    <p>🌡 Temperatura: ${data.current.temp_c}°C</p>
    <p>☁ Condição: ${data.current.condition.text}</p>
    <img src="${data.current.condition.icon}" />
    <p>💨 Vento: ${data.current.wind_kph} km/h</p>
  `;
  changeBackground(data.current.condition.text);
}

function changeBackground(condition) {
  console.log("Passou aqui!");
  const body = document.body;

  const clima = condition.toLowerCase();

  if (clima.includes("sol")) {
    body.style.backgroundImage =
      "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9')";
  } else if (clima.includes("nublado")) {
    body.style.backgroundImage =
      "url('https://images.unsplash.com/photo-1499346030926-9a72daac6c63')";
  } else if (clima.includes("chuva")) {
    body.style.backgroundImage =
      "url('https://images.unsplash.com/photo-1501696461415-6bd6660c6742')";
  } else {
    body.style.backgroundImage =
      "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')";
  }

  body.style.backgroundSize = "cover";
  body.style.backgroundPosition = "center";
  body.classList.add("ativar");
}
