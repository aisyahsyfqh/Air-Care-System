document.addEventListener("DOMContentLoaded", () => {

    loadDashboard();

    loadHistoricalData("2022");

    // YEAR FILTER

    document.getElementById(
        "yearFilter"
    ).addEventListener(

        "change",

        function () {

            loadHistoricalData(
                this.value
            );

        }

    );

});

// LOAD DASHBOARD

async function loadDashboard() {

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            const lat =
                position.coords.latitude;

            const lon =
                position.coords.longitude;

            try {

                const locationData =
                    await AirCareAPI.getLocationName(
                        lat,
                        lon
                    );

                const weatherData =
                    await AirCareAPI.getWeather(
                        lat,
                        lon
                    );

                const airData =
                    await AirCareAPI.getAirQuality(
                        lat,
                        lon
                    );

                renderLocation(locationData);

                renderWeather(weatherData);

                renderAQI(airData);

            }

            catch (error) {

                console.log(error);

            }

        }

    );

}

// LOCATION

function renderLocation(locationData) {

    const area =

        locationData.address.city ||

        locationData.address.town ||

        locationData.address.state ||

        "Malaysia";


    document.getElementById(
        "dashboardLocation"
    ).innerHTML =

        `📍 ${area}`;

}

// WEATHER
function renderWeather(weatherData) {

    document.getElementById(
        "dashboardTemp"
    ).innerHTML =

        `${weatherData.main.temp.toFixed(0)}°C`;


    document.getElementById(
        "dashboardHumidity"
    ).innerHTML =

        `${weatherData.main.humidity}%`;

}


// AQI

function renderAQI(airData) {

    const aqi =
        airData.list[0].main.aqi;

    const pm25 =
        airData.list[0].components.pm2_5;

    let aqiNumber;
    let status;
    let color;


    switch (aqi) {

        case 1:

            aqiNumber = 45;
            status = "Good";
            color = "#38B000";

            break;


        case 2:

            aqiNumber = 72;
            status = "Moderate";
            color = "#FFB703";

            break;


        case 3:

            aqiNumber = 120;
            status = "Unhealthy";
            color = "#FB8500";

            break;


        case 4:

            aqiNumber = 180;
            status = "Very Unhealthy";
            color = "#D00000";

            break;


        default:

            aqiNumber = 250;
            status = "Hazardous";
            color = "#6A040F";

    }


    document.getElementById(
        "dashboardAQI"
    ).innerHTML =

        aqiNumber;


    document.getElementById(
        "dashboardStatus"
    ).innerHTML =

        status;


    document.getElementById(
        "dashboardStatus"
    ).style.background =

        color;


    document.getElementById(
        "dashboardPM"
    ).innerHTML =

        pm25.toFixed(1);

}


// GLOBAL CHART VARIABLE

let pollutionChart;


// LOAD HISTORICAL DATA

async function loadHistoricalData(year) {

    try {

        const response =
            await fetch(

                "../data/data-gov-air-pollution.json"

            );

        const data =
            await response.json();

        // FILTER PM2.5 + YEAR

        const pm25Data =
            data.filter(item =>

                item.pollutant === "PM 2.5" &&

                item.date.startsWith(year) &&

                item.concentration

            );


        // LABELS

        const labels =
            pm25Data.map(item => {

                const date =
                    new Date(item.date);

                return date.toLocaleString(
                    "default",
                    {
                        month: "short"
                    }
                );

            });


        // VALUES

        const values =
            pm25Data.map(item =>

                item.concentration

            );

        // RENDER CHART

        renderTrendChart(
            labels,
            values,
            year
        );

    }

    catch (error) {

        console.log(error);

    }

}


// RENDER TREND CHART

function renderTrendChart(
    labels,
    values,
    year
) {

    const ctx =
        document.getElementById(
            "aqiTrendChart"
        );


    // DESTROY OLD CHART

    if (pollutionChart) {

        pollutionChart.destroy();

    }


    pollutionChart =
        new Chart(ctx, {

            type: "line",

            data: {

                labels: labels,

                datasets: [

                    {

                        label:
                            `PM2.5 (${year})`,

                        data: values,

                        borderColor:
                            "#0077B6",

                        backgroundColor:
                            "rgba(0,119,182,0.12)",

                        tension: 0.4,

                        fill: true,

                        borderWidth: 3,

                        pointRadius: 4

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: true,

                plugins: {

                    legend: {

                        display: false

                    }

                },

                scales: {

                    y: {

                        beginAtZero: true

                    }

                }

            }

        });

}