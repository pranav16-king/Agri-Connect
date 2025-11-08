// Function to fetch current weather data
async function fetchCurrentWeather() {
    const apiKey = '67a6ea1f6b4f7e5106e772838f73f176';
    const city = 'Aurangabad'; // Based on the embedded map
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        // Update current weather elements
        document.getElementById('currentTemp').textContent = `Temperature: ${data.main.temp}°C`;
        document.getElementById('currentCondition').textContent = `Condition: ${data.weather[0].description}`;
        document.getElementById('currentHumidity').textContent = `Humidity: ${data.main.humidity}%`;
        document.getElementById('windSpeed').textContent = `Wind Speed: ${data.wind.speed} km/h`;

        // Note: Soil moisture is not directly available from OpenWeatherMap API. Using a placeholder or approximation if needed.
        // For demonstration, setting a placeholder. In a real app, you might integrate another API or sensor data.
        document.getElementById('soilMoisture').textContent = `Soil Moisture: N/A (Not available from API)`;
    } catch (error) {
        console.error('Error fetching current weather:', error);
        // Handle errors, e.g., display a message
        document.getElementById('currentTemp').textContent = 'Temperature: Error loading';
        document.getElementById('currentCondition').textContent = 'Condition: Error loading';
        document.getElementById('currentHumidity').textContent = 'Humidity: Error loading';
        document.getElementById('windSpeed').textContent = 'Wind Speed: Error loading';
        document.getElementById('soilMoisture').textContent = 'Soil Moisture: Error loading';
    }
}

// Function to fetch forecast data for rainfall
async function fetchRainfallForecast() {
    const apiKey = '67a6ea1f6b4f7e5106e772838f73f176';
    const city = 'Aurangabad';
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        // Calculate rainfall for today and next 7 days
        const now = new Date();
        const today = now.toDateString();
        let rainfallToday = 0;
        let rainfallWeek = 0;

        data.list.forEach(item => {
            const itemDate = new Date(item.dt * 1000);
            const itemDateString = itemDate.toDateString();
            const rain = item.rain ? item.rain['3h'] || 0 : 0;

            if (itemDateString === today) {
                rainfallToday += rain;
            }
            rainfallWeek += rain;
        });

        // Update rainfall elements
        document.getElementById('rainfallToday').textContent = `Today: ${rainfallToday.toFixed(2)} mm`;
        document.getElementById('rainfallWeek').textContent = `Next 7 Days: ${rainfallWeek.toFixed(2)} mm`;
    } catch (error) {
        console.error('Error fetching forecast:', error);
        document.getElementById('rainfallToday').textContent = 'Today: Error loading';
        document.getElementById('rainfallWeek').textContent = 'Next 7 Days: Error loading';
    }
}

// Call the functions when the page loads
window.onload = function() {
    fetchCurrentWeather();
    fetchRainfallForecast();
};
