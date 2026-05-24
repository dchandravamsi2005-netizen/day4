const apiKey = "9e351e8f7ea91d44a05693fc2e175810";

const cityInput = document.getElementById("cityInput");

const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");

const temperature = document.getElementById("temperature");

const description = document.getElementById("description");

const humidity = document.getElementById("humidity");

const wind = document.getElementById("wind");

const errorMessage = document.getElementById("errorMessage");

async function getWeather(city) {

    try {

        errorMessage.innerText = "";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        cityName.innerText = data.name;

        temperature.innerText =
            Math.round(data.main.temp) + "°C";

        description.innerText =
            data.weather[0].description;

        humidity.innerText =
            data.main.humidity + "%";

        wind.innerText =
            data.wind.speed + " km/h";

    }

    catch (error) {

        errorMessage.innerText =
            error.message;
    }
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city !== "") {
        getWeather(city);
    }
});

getWeather("Hyderabad");