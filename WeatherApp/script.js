const apiKey = "c9cd833ac7a03c270abc53e1cc8bf10f";

const city = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", async () => {

    const cityName = city.value;

    if (cityName === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert("City not found");
            return;
        }

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temperature").innerText = "🌡 Temperature: " + data.main.temp + " °C";
        document.getElementById("condition").innerText = "☁ Condition: " + data.weather[0].main;
        document.getElementById("humidity").innerText = "💧 Humidity: " + data.main.humidity + "%";
        document.getElementById("wind").innerText = "🌬 Wind Speed: " + data.wind.speed + " m/s";

        // Weather Status
        let temp = data.main.temp;
        let status = "";

        if (temp < 15) {
            status = "🥶 Cold";
        } else if (temp >= 15 && temp < 25) {
            status = "😊 Pleasant";
        } else if (temp >= 25 && temp < 35) {
            status = "🌤 Moderate";
        } else {
            status = "🔥 Harsh / Very Hot";
        }

        document.getElementById("status").innerText = "🌍 Weather Status: " + status;

    } catch (error) {
        alert("Something went wrong!");
        console.log(error);
    }

});