const apiKey = "56bfcaeeaec5c55c63cb73b850eeec0b";

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

   fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => {
            if (data.cod !== 200) {
                alert("City not found");
                document.getElementById("weatherCard").style.display = "none";
                return;
            }

            document.getElementById("weatherCard").style.display = "block";
            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temperature").innerText = "Temperature: " + data.main.temp + " °C";
            document.getElementById("condition").innerText = "Condition: " + data.weather[0].description;
            document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
            document.getElementById("wind").innerText = "Wind Speed: " + data.wind.speed + " m/s";
        })
        .catch(() => {
            alert("Unable to fetch weather data");
        });
}
