const API_KEY = "df821449a48bbb6fdbc08fb6962feee2";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    if(city === ""){
        showError("Please enter a city name");
        return;
    }

    document.getElementById("loading").classList.remove("hidden");
    document.getElementById("weatherResult").classList.add("hidden");
    document.getElementById("error").classList.add("hidden");

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerText =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temp").innerText =
            Math.round(data.main.temp);

        document.getElementById("description").innerText =
            data.weather[0].description;

        document.getElementById("humidity").innerText =
            data.main.humidity;

        document.getElementById("wind").innerText =
            data.wind.speed;

        document.getElementById("feelsLike").innerText =
            Math.round(data.main.feels_like);

        document.getElementById("weatherResult")
            .classList.remove("hidden");

    } catch(error){

        showError(error.message);

    } finally {

        document.getElementById("loading")
            .classList.add("hidden");
    }
}

function showError(message){

    const errorDiv = document.getElementById("error");

    errorDiv.innerText = message;
    errorDiv.classList.remove("hidden");
}