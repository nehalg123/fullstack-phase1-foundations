// 1. Grab DOM elements
const citySelect = document.querySelector("#city-select");
const fetchBtn = document.querySelector("#fetch-btn");
const statusMsg = document.querySelector("#status-msg");

const cityNameEl = document.querySelector("#city-name");
const updatedTimeEl = document.querySelector("#updated-time");
const tempDisplayEl = document.querySelector("#temp-display");
const windDisplayEl = document.querySelector("#wind-display");
const humidityDisplayEl = document.querySelector("#humidity-display");

// 2. Async function to fetch live weather JSON and render it to the DOM
const loadWeather = async () => {
    const [lat, lon, city] = citySelect.value.split(",");
    const params = new URLSearchParams({
        latitude: lat,
        longitude: lon,
        current_weather: "true"
    });
    const apiUrl = `https://api.open-meteo.com/v1/forecast?${params}`;
    statusMsg.textContent = `Fetching live weather for ${city}...`;
    statusMsg.classList.remove("hidden", "text-red-400");
    statusMsg.classList.add("text-blue-400");

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            const errBody = await response.text();
            throw new Error(`Status ${response.status}: ${errBody}`);
        }

        const data = await response.json();
        const { temperature, windspeed, winddirection, time } = data.current_weather;

        // Render parsed values into the DOM
        cityNameEl.textContent = city;
        updatedTimeEl.textContent = `Observation time (UTC): ${time.replace("T", " ")}`;
        tempDisplayEl.textContent = `${temperature}°C`;
        windDisplayEl.textContent = `${windspeed} km/h`;
        humidityDisplayEl.textContent = `${winddirection}°`;

        statusMsg.classList.add("hidden");
    } catch (error) {
        statusMsg.textContent = `Error: ${error.message}`;
        statusMsg.classList.remove("text-blue-400");
        statusMsg.classList.add("text-red-400");
    }
};

// 3. Trigger fetch on button click, dropdown change, and initial page load
fetchBtn.addEventListener("click", loadWeather);
citySelect.addEventListener("change", loadWeather);
loadWeather();