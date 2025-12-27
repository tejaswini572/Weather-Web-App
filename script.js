const apiKey = "75fd09b93c8293bf081b024cfd058d62";

function getWeather() {
    const city = document.getElementById("cityInput").value;
    const weatherResult = document.getElementById("weatherResult");

    if (city === "") {
        weatherResult.innerHTML = "Please enter a city name.";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                weatherResult.innerHTML = "City not found.";
                return;
            }

            const temperature = data.main.temp;
            const condition = data.weather[0].description;

            weatherResult.innerHTML = `
                <h3>${data.name}</h3>
                <p>Temperature: ${temperature} °C</p>
                <p>Condition: ${condition}</p>
            `;
        })
        .catch(error => {
            weatherResult.innerHTML = "Error fetching data.";
            console.error(error);
        });
}
