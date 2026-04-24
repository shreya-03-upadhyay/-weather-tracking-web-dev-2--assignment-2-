// const apiKey = "YOUR_API_KEY"; // replace with your API key

// const searchBtn = document.getElementById("searchBtn");
// const cityInput = document.getElementById("cityInput");
// const resultDiv = document.getElementById("weatherResult");
// const historyList = document.getElementById("historyList");

// // Load history on page load
// window.onload = loadHistory;

// searchBtn.addEventListener("click", () => {
//     const city = cityInput.value.trim();
//     if (city === "") {
//         alert("Please enter a city name");
//         return;
//     }
//     getWeather(city);
// });

// // Async function
// async function getWeather(city) {
//     console.log("1️⃣ Start fetching");

//     try {
//         console.log("2️⃣ Before fetch");

//         const response = await fetch(
//             `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
//         );

//         console.log("3️⃣ After fetch (response received)");

//         if (!response.ok) {
//             throw new Error("City not found");
//         }

//         const data = await response.json();

//         console.log("4️⃣ Data parsed");

//         displayWeather(data);
//         saveToLocalStorage(city);

//     } catch (error) {
//         console.log(" Error occurred:", error);
//         resultDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
//     }

//     console.log("5️⃣ End of function");
// }

// // Display weather
// function displayWeather(data) {
//     resultDiv.innerHTML = `
//         <h2>${data.name}</h2>
//         <p>Temperature: ${data.main.temp} °C</p>
//         <p>Condition: ${data.weather[0].main}</p>
//     `;
// }

// // Save to Local Storage
// function saveToLocalStorage(city) {
//     let history = JSON.parse(localStorage.getItem("cities")) || [];

//     if (!history.includes(city)) {
//         history.push(city);
//         localStorage.setItem("cities", JSON.stringify(history));
//     }

//     loadHistory();
// }

// // Load history
// function loadHistory() {
//     let history = JSON.parse(localStorage.getItem("cities")) || [];
//     historyList.innerHTML = "";

//     history.forEach(city => {
//         let li = document.createElement("li");
//         li.textContent = city;

//         li.addEventListener("click", () => {
//             getWeather(city);
//         });

//         historyList.appendChild(li);
//     });
// }

// // const apiKey = "YOUR_API_KEY";

// // const searchBtn = document.getElementById("searchBtn");
// // const cityInput = document.getElementById("cityInput");
// // const resultDiv = document.getElementById("weatherResult");
// // const historyList = document.getElementById("historyList");

// // // Load history when page opens
// // window.onload = loadHistory;

// // // Search button click
// // searchBtn.addEventListener("click", () => {
// //     const city = cityInput.value.trim();

// //     if (city === "") {
// //         alert("Enter city name");
// //         return;
// //     }

// //     getWeather(city);
// // });

// // // Fetch weather
// // async function getWeather(city) {
// //     try {
// //         const response = await fetch(
// //             `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
// //         );

// //         if (!response.ok) {
// //             throw new Error("City not found");
// //         }

// //         const data = await response.json();

// //         displayWeather(data);
// //         saveCity(city); // 👈 store search

// //     } catch (error) {
// //         resultDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
// //     }
// // }

// // // Display result
// // function displayWeather(data) {
// //     resultDiv.innerHTML = `
// //         <h2>${data.name}</h2>
// //         <p>Temperature: ${data.main.temp} °C</p>
// //         <p>Condition: ${data.weather[0].main}</p>
// //     `;
// // }

// // //  Save city in Local Storage
// // function saveCity(city) {
// //     let cities = JSON.parse(localStorage.getItem("cities")) || [];

// //     if (!cities.includes(city)) {
// //         cities.push(city);
// //         localStorage.setItem("cities", JSON.stringify(cities));
// //     }

// //     loadHistory(); // refresh list
// // }

// // //  Load recent searches
// // function loadHistory() {
// //     let cities = JSON.parse(localStorage.getItem("cities")) || [];

// //     historyList.innerHTML = "";

// //     cities.forEach(city => {
// //         let li = document.createElement("li");
// //         li.textContent = city;

// //         // Click to search again
// //         li.addEventListener("click", () => {
// //             getWeather(city);
// //         });

// //         historyList.appendChild(li);
// //     });
// // }

// initial vairables
let details = document.querySelector('.details');
let form = document.querySelector('form');
let input = document.getElementById('city');
let historyArea = document.getElementById('history');

let his = JSON.parse(localStorage.getItem('history')) || [];    // the actual history array
let hisCities = []; // array to store the p elements of history

// Function to populate the history
function populateHistory() {
    historyArea.innerHTML = '';
    hisCities = [];
    his.forEach(city=>{
        let cityP = document.createElement('p');
        cityP.textContent = city;
        historyArea.appendChild(cityP);
        hisCities.push(cityP);
    })
}

populateHistory();

// re-fetching the weather of the history cities
const historySearch = () => {
    hisCities.forEach(city=>{
    city.addEventListener('click', (e)=>{
        let city = e.target.textContent;
        details.innerHTML = 'Loading...'
        getWeatherDetails(city);
        console.log('clicked', e.target.textContent)
    })
})};

historySearch();

// this is the function to get the City Name. By Default the city's value is Delhi
async function getCityName(cityName = "Delhi") {
    try {
        let name = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`);
        let response = await name.json();
        let result = response.results[0]
        let latitude = result.latitude;
        let longitude = result.longitude;
        let city = result.name;
        // console.log(result.name);
        // console.log(result.latitude);
        // console.log(result.longitude);
        return [latitude, longitude, city]
    } catch (error) {
        console.log(error);
    }

}

// This is the actual function to get the weather details
async function getWeatherDetails(cityName = 'Delhi') {
    try {
        // part of making the correct URL
        let [latitude, longitude, city] = await getCityName(cityName);
        console.log(city)
        let url = `https://api.open-meteo.com/v1/forecast?...& // line break here
timezone=auto`;
        url = url.replace('...', `latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m`);
        console.log(url);
//https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current_weather=true
        // part of fetching the actual data

        // what we need -> City, Temperature, Weather, Humidity, Wind
        let weatherObject = await fetch(url);
        let response = await weatherObject.json();

        // geting the textual data from the weather code
        let weather_code = await fetch('weather_code.json');
        let weather_code_response = await weather_code.json();
        console.log(response)

        // Getting the actual data
        let current_weather = response.current_weather;
        let current_weather_units = response.current_weather_units;

        let temperature = current_weather.temperature;
        let temperatureUnit = current_weather_units.temperature;

        let weather = weather_code_response[current_weather.weathercode];

        let humidity = Math.round(response.hourly.relative_humidity_2m.reduce((curr, acc)=> curr+acc ,0)/response.hourly.relative_humidity_2m.length); // taking the average of the humidity array and rouding it off.
        let humidity_unit = response.hourly_units.relative_humidity_2m;

        let wind = current_weather.windspeed;
        let wind_unit = current_weather_units.windspeed;

        console.log(temperature, temperatureUnit);
        console.log(weather);
        console.log(humidity, humidity_unit);
        console.log(wind, wind_unit);

        // appending the values in the DOM.
        let cityDOM = document.createElement('div');
        cityDOM.className = 'info-strip';
        cityDOM.innerHTML = `<p>City: </p><p>${city}</p>`;

        let temperatureDOM = document.createElement('div');
        temperatureDOM.className = 'info-strip';
        temperatureDOM.innerHTML = `<p>Temperature: </p><p>${temperature}${temperatureUnit}</p>`;

        let weatherDOM = document.createElement('div');
        weatherDOM.className = 'info-strip';
        weatherDOM.innerHTML = `<p>Weather: </p><p>${weather}</p>`;

        let humidityDOM = document.createElement('div');
        humidityDOM.className = 'info-strip';
        humidityDOM.innerHTML = `<p>Humidity: </p><p>${humidity}${humidity_unit}</p>`;

        let windDOM = document.createElement('div');
        windDOM.className = 'info-strip';
        windDOM.innerHTML = `<p>Wind: </p><p>${wind}${wind_unit}</p>`;

        // removing the previous data and showing the latest one
        details.innerHTML = '';
        details.appendChild(cityDOM);
        details.appendChild(temperatureDOM);
        details.appendChild(weatherDOM);
        details.appendChild(humidityDOM);
        details.appendChild(windDOM);

        // dealing with the local storage
        let tempArr = JSON.parse(localStorage.getItem('history')) || [];
        if(!his.includes(city)){
            tempArr.push(city);
            localStorage.setItem('history', JSON.stringify(tempArr));
            his = JSON.parse(localStorage.getItem('history'));
        }

        populateHistory(); // repopulating the entire history array
        historySearch();    // in initiating the search history function

    } catch (err) {
        details.innerHTML = '';
        console.log(err);
        let errCard = document.createElement('div');
        errCard.style.textAlign = 'center';
        errCard.style.fontSize = '2rem';
        errCard.textContent = 'Data Not Found';
        details.appendChild(errCard);
    }
}

// linking the form with the api to fetch the data
form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let city = input.value;
    details.innerHTML = 'Loading...'
    getWeatherDetails(city);
    input.value = '';
})