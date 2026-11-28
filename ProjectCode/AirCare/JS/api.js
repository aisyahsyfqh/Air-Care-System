const API_KEY = "d42056d0f52ada806be040ae39d8469f";

const AirCareAPI = {

    async getLocationName(lat, lon) {

        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
        );

        return await response.json();
    },

    async getWeather(lat, lon) {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        return await response.json();
    },

    async getAirQuality(lat, lon) {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
        );

        return await response.json();
    },

    async getHistoricalData() {

        const response = await fetch(
            "https://api.data.gov.my/data-catalogue?id=air_pollution&limit=30"
        );

        return await response.json();
    }

};