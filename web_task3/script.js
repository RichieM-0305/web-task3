async function getWeather() {
  let response = await fetch("https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric");
  let data = await response.json();
  console.log("Temperature:", data.main.temp + "°C");
}
getWeather();
