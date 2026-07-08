const weatherInfo = document.getElementById('weatherInfo');
const refreshWeatherBtn = document.getElementById('refreshWeather');

const weatherFallback = {
    city: 'Your Location',
    temperature: 'N/A',
    description: 'Weather data unavailable'
};

function updateWeatherUI(data) {
    if (!weatherInfo) return;

    weatherInfo.innerHTML = `
        <div>
            <strong>${data.city}</strong><br>
            ${data.temperature}°C<br>
            ${data.description}
        </div>
    `;
}

async function fetchWeather() {
    if (!weatherInfo) return;

    weatherInfo.textContent = 'Loading weather...';

    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current=temperature_2m,weather_code&timezone=auto');

        if (!response.ok) throw new Error('Weather request failed');

        const data = await response.json();
        const code = data.current?.weather_code;
        const weatherMap = {
            0: 'Clear sky',
            1: 'Mainly clear',
            2: 'Partly cloudy',
            3: 'Overcast',
            45: 'Fog',
            48: 'Depositing rime fog',
            51: 'Light drizzle',
            61: 'Rain',
            71: 'Snow',
            80: 'Rain showers',
            95: 'Thunderstorm'
        };

        updateWeatherUI({
            city: 'Delhi, India',
            temperature: data.current?.temperature_2m ?? weatherFallback.temperature,
            description: weatherMap[code] || 'Weather update'
        });
    } catch (error) {
        updateWeatherUI(weatherFallback);
    }
}

refreshWeatherBtn?.addEventListener('click', fetchWeather);
fetchWeather();
