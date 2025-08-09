// Weather App JavaScript
// Replace 'YOUR_API_KEY' with your actual OpenWeatherMap API key
const API_KEY = 'c305baf4a4111d126432f4a91189e911'; // Get your free API key from https://openweathermap.org/api
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const weatherCard = document.getElementById('weatherCard');

// Weather data elements
const cityName = document.getElementById('cityName');
const country = document.getElementById('country');
const weatherIcon = document.getElementById('weatherIcon');
const temp = document.getElementById('temp');
const description = document.getElementById('description');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');

// Event listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Initialize app with default city
document.addEventListener('DOMContentLoaded', () => {
    // Load default city (London) on page load
    fetchWeatherData('London');
});

/**
 * Handle search button click and input validation
 */
function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    if (!API_KEY || API_KEY === 'YOUR_API_KEY') {
        showError('Please add your OpenWeatherMap API key to app.js');
        return;
    }
    
    fetchWeatherData(city);
}

/**
 * Fetch weather data from OpenWeatherMap API
 * @param {string} city - City name to search for
 */
async function fetchWeatherData(city) {
    try {
        // Show loading spinner
        showLoading();
        
        // Construct API URL
        const url = `${API_BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        
        // Fetch data from API
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(getErrorMessage(response.status));
        }
        
        const data = await response.json();
        
        // Display weather data
        displayWeatherData(data);
        
    } catch (err) {
        console.error('Error fetching weather data:', err);
        showError(err.message);
    }
}

/**
 * Display weather data in the UI
 * @param {Object} data - Weather data from API
 */
function displayWeatherData(data) {
    try {
        // Hide loading and error states
        hideLoading();
        hideError();
        
        // Update location information
        cityName.textContent = data.name;
        country.textContent = data.sys.country;
        
        // Update main weather info
        temp.textContent = Math.round(data.main.temp);
        description.textContent = data.weather[0].description;
        
        // Update weather icon
        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        weatherIcon.alt = data.weather[0].description;
        
        // Update weather details
        feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${data.wind.speed} m/s`;
        pressure.textContent = `${data.main.pressure} hPa`;
        
        // Show weather card with animation
        showWeatherCard();
        
        // Clear input field
        cityInput.value = '';
        
    } catch (err) {
        console.error('Error displaying weather data:', err);
        showError('Error displaying weather data');
    }
}

/**
 * Show loading spinner
 */
function showLoading() {
    loading.style.display = 'block';
    weatherCard.style.display = 'none';
    error.style.display = 'none';
}

/**
 * Hide loading spinner
 */
function hideLoading() {
    loading.style.display = 'none';
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    hideLoading();
    weatherCard.style.display = 'none';
    errorMessage.textContent = message;
    error.style.display = 'block';
}

/**
 * Hide error message
 */
function hideError() {
    error.style.display = 'none';
}

/**
 * Show weather card with animation
 */
function showWeatherCard() {
    weatherCard.style.display = 'block';
    weatherCard.style.opacity = '0';
    weatherCard.style.transform = 'translateY(30px)';
    
    // Trigger animation
    setTimeout(() => {
        weatherCard.style.transition = 'all 0.5s ease';
        weatherCard.style.opacity = '1';
        weatherCard.style.transform = 'translateY(0)';
    }, 10);
}

/**
 * Get appropriate error message based on HTTP status code
 * @param {number} status - HTTP status code
 * @returns {string} - User-friendly error message
 */
function getErrorMessage(status) {
    switch (status) {
        case 401:
            return 'Invalid API key. Please check your OpenWeatherMap API key.';
        case 404:
            return 'City not found. Please check the spelling and try again.';
        case 429:
            return 'Too many requests. Please try again later.';
        case 500:
            return 'Server error. Please try again later.';
        default:
            return 'Failed to fetch weather data. Please try again.';
    }
}

/**
 * Add some interactive features for better UX
 */

// Add focus styles to search input
cityInput.addEventListener('focus', () => {
    cityInput.parentElement.style.transform = 'scale(1.02)';
    cityInput.parentElement.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)';
});

cityInput.addEventListener('blur', () => {
    cityInput.parentElement.style.transform = 'scale(1)';
    cityInput.parentElement.style.boxShadow = '0 8px 32px rgba(0,0,0,0.2)';
});

// Add ripple effect to search button
searchBtn.addEventListener('click', (e) => {
    const ripple = document.createElement('span');
    const rect = searchBtn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255,255,255,0.5);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    searchBtn.style.position = 'relative';
    searchBtn.style.overflow = 'hidden';
    searchBtn.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add keyboard accessibility
document.addEventListener('keydown', (e) => {
    // Press 'f' to focus search input
    if (e.key === 'f' && !e.ctrlKey && !e.altKey && document.activeElement !== cityInput) {
        e.preventDefault();
        cityInput.focus();
    }
    
    // Press 'Escape' to clear input and blur
    if (e.key === 'Escape') {
        cityInput.value = '';
        cityInput.blur();
        hideError();
    }
});

// Add some console logs for debugging
console.log('Weather App initialized!');
console.log('Press "f" to focus search input, "Escape" to clear');

// Optional: Add geolocation support
if ('geolocation' in navigator) {
    // You can uncomment this to add geolocation features
    /*
    const getLocationBtn = document.createElement('button');
    getLocationBtn.textContent = '📍 Use My Location';
    getLocationBtn.className = 'location-btn';
    getLocationBtn.addEventListener('click', getCurrentLocationWeather);
    document.querySelector('.search-container').appendChild(getLocationBtn);
    */
}

/**
 * Get weather for user's current location (optional feature)
 */
function getCurrentLocationWeather() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by this browser');
        return;
    }
    
    showLoading();
    
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            try {
                const { latitude, longitude } = position.coords;
                const url = `${API_BASE_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;
                
                const response = await fetch(url);
                
                if (!response.ok) {
                    throw new Error(getErrorMessage(response.status));
                }
                
                const data = await response.json();
                displayWeatherData(data);
                
            } catch (err) {
                console.error('Error fetching location weather:', err);
                showError(err.message);
            }
        },
        (err) => {
            console.error('Geolocation error:', err);
            showError('Unable to get your location');
        }
    );
}