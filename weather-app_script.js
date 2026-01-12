
const getweatherBtn = document.getElementById('get-weather-btn');
const cityInput = document.getElementById('city-input');
const weatherDisplay = document.getElementById('weather-result');
const refreshBtn = document.getElementById('refresh-btn');


const fetchWeather = async () => {
    const city = cityInput.value.trim();

    if (cityInput.value === '') { // check for empty input before making API call
        weatherDisplay.innerHTML = `
        <span class="text-red-600 text-xl">🔴Please enter a city name.🔴</span>
        `;
        weatherDisplay.classList.remove('hidden');  
    }
    try { const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8095782fdccab95b677bc04728f74efe&units=metric`);
        const data = await response.json();
        if (data.cod === 200) {
            const iconCode = data.weather[0].icon;
            const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
            weatherDisplay.classList.remove('hidden');
            weatherDisplay.innerHTML = `
            <div class="the-weather">
                <h2>Weather in ${data.name}: <h3>${data.weather[0].description}</h3><img src="${iconUrl}" alt="${data.weather[0].description}" /></h2>
                <p>Temperature: ${Math.floor(data.main.temp)}°C | Humidity: ${data.main.humidity}%</p>
            </div>
            `; 
        } else {
            weatherDisplay.classList.remove('hidden');
            weatherDisplay.innerText = `Error: ${data.message}`;
        }
    } catch (error) {
        weatherDisplay.innerText = '❗Failed to fetch weather data. Please try again later.❗';
        console.error('Error fetching weather data:', error);
    }
};

async function getLongLat(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=8095782fdccab95b677bc04728f74efe`);
        const data = await response.json();
        if (data.length > 0) {
            return { lat: data[0].lat, lon: data[0].lon };  
        } else {
            throw new Error('City not found');
        }   
    } catch (error) {
        console.error('Error fetching geolocation data:', error);
        throw error;
    }   
}

getweatherBtn.addEventListener('click', async () => {
    await fetchWeather() // await the fetchWeeather() and so as to clear the cityInput.value after the fetch is complete
    cityInput.value = '';
});

cityInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        fetchWeather();
    }
});

// Temperature Unit Buttons
const tempCBtn = document.getElementById('celsius-btn');
const tempFBtn = document.getElementById('fahrenheit-btn'); 

tempCBtn.addEventListener('click', async () => {
    const city = cityInput.value; 
    try {
        const { lat, lon } = await getLongLat(city);
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=8095782fdccab95b677bc04728f74efe&units=metric`);  
        const data = await response.json();
        if (data.cod === 200) {
            const iconCode = data.weather[0].icon;
            const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
            weatherDisplay.classList.remove('hidden');
            weatherDisplay.innerHTML = `
            <div class="the-weather">
                <h2>Weather in ${data.name}: <h3>${data.weather[0].description}</h3><img src="${iconUrl}" alt="${data.weather[0].description}" /></h2>
                <p>Temperature: ${Math.floor(data.main.temp)}°C | Humidity: ${data.main.humidity}%</p>
            </div>
            `; 
        } else {
            weatherDisplay.innerText = `Error: ${data.message}`;
        }
    } catch (error) {
        weatherDisplay.innerText = 'Failed to fetch weather data. Please try again later.';
        console.error('Error fetching weather data:', error);
    }  
    if (cityInput.value === '') {
        weatherDisplay.innerHTML = `
        <span class="text-red-400">Please enter a city name.</span>
        `;
        weatherDisplay.classList.remove('hidden');  
    } 
    cityInput.value = '';
});

tempFBtn.addEventListener('click', async () => {
    const city = cityInput.value;   
    try {
        const { lat, lon } = await getLongLat(city);
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=8095782fdccab95b677bc04728f74efe&units=imperial`);  
        const data = await response.json(); 
        if (data.cod === 200) {
            const iconCode = data.weather[0].icon;
            const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
            weatherDisplay.classList.remove('hidden');
            weatherDisplay.innerHTML = `
            <div class="the-weather">
                <h2>Weather in ${data.name}: <h3>${data.weather[0].description}</h3><img src="${iconUrl}" alt="${data.weather[0].description}" /></h2>
                <p>Temperature: ${Math.floor(data.main.temp)}°F | Humidity: ${data.main.humidity}%</p>
            </div>
            `; 
        } else {
            weatherDisplay.innerText = `Error: ${data.message}`;
        }   
    } catch (error) {
        weatherDisplay.innerText = 'Failed to fetch weather data. Please try again later.';
        console.error('Error fetching weather data:', error);
    }
    if (cityInput.value === '') {
        weatherDisplay.innerHTML = `
        <span class="text-red-400">Please enter a city name.</span>
        `;
        weatherDisplay.classList.remove('hidden');  
    }
    cityInput.value = '';
});

//active state temp buttons
function setActive(button) {
    const buttons = [tempCBtn, tempFBtn];
    buttons.forEach(btn => {
        btn.classList.remove('bg-slate-600', 'text-white');
        btn.classList.add('bg-red-600', 'text-black');
    });

    button.classList.remove('bg-red-600', 'text-black');
    button.classList.add('bg-blue-600', 'text-white');
}
tempCBtn.addEventListener('click', () => setActive(tempCBtn));
tempFBtn.addEventListener('click', () => setActive(tempFBtn));

// Refresh Button
refreshBtn.addEventListener('click', () => {
    cityInput.value = '';
    weatherDisplay.classList.add('hidden'); 
    tempCBtn.classList.remove('bg-slate-600', 'text-white');
    tempCBtn.classList.add('bg-red-600', 'text-black');
    tempFBtn.classList.remove('bg-slate-600', 'text-white');
    tempFBtn.classList.add('bg-red-600', 'text-black');
})