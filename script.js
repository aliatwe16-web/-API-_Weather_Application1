let weather = {
    apiKey: "22dc409ac99f701e4171ac7d8f68fafb",
    fetchWeather: function (city) {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${this.apiKey}`)
            .then((response) => response.json())
            .then((data) => {
                console.log(data)
                this.displayWeather(data)
            })
            .catch(error => console.error(error))
    },
    displayWeather: function (data) {
        document.querySelector(".city").textContent = "Weather in " + data.name;
        document.querySelector(".weather").classList.remove("loading");
        document.querySelector(".temp").textContent = data.main.temp + "°C";
        document.querySelector(".icon").src =
            "https://openweathermap.org/img/wn/" + data.weather[0].icon + ".png";
        document.querySelector(".description").textContent = data.weather[0].description;
        document.querySelector(".humidity").textContent = "Humidity: "+ data.main.humidity + "%";
        document.querySelector(".wind").textContent = "Wind speed: " + data.wind.speed + " km/h"



    }
}
weather.fetchWeather("lebanon")


//  // if we dont want use ` we can
//  "https://api.openweathermap.org/data/2.5/weather?q=" +
//     	city +
//     	"&units=metric&appid=" +
//     	this.apiKey