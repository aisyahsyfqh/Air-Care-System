
// DISPLAY USER NAME

const fullname =
    localStorage.getItem("fullname");


if (fullname) {

    // GET FIRST NAME ONLY

    const firstName =
        fullname.split(" ")[0];


    document.getElementById(
        "welcomeUser"
    ).innerHTML =

        `Hello, ${firstName} 👋`;

}

// API KEY

const apiKey =
    "2d7d00e6facfb9b1644bd668f81d14a3";

// GET LOCATION

navigator.geolocation.getCurrentPosition(

    async (position) => {

        let lat =
            position.coords.latitude;

        let lon =
            position.coords.longitude;


        try {


            // LOCATION

            const locationResponse =
                await fetch(

                    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`

                );

            const locationData =
                await locationResponse.json();


            let areaName =

                locationData.address.city ||

                locationData.address.town ||

                locationData.address.state ||

                "Malaysia";


            document.getElementById(
                "locationText"
            ).innerHTML =

                `📍 ${areaName}`;

            // WEATHER

            const weatherResponse =
                await fetch(

                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`

                );

            const weatherData =
                await weatherResponse.json();


            let temperature =
                weatherData.main.temp;

            let humidity =
                weatherData.main.humidity;


            document.getElementById(
                "tempValue"
            ).innerHTML =

                `${temperature.toFixed(0)}°C`;


            document.getElementById(
                "humidityValue"
            ).innerHTML =

                `${humidity}%`;

            // AIR POLLUTION

            const response =
                await fetch(

                    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`

                );

            const data =
                await response.json();


            let aqi =
                data.list[0].main.aqi;

            let pm25 =
                data.list[0].components.pm2_5;


            let aqiText = "";
            let aqiNumber = "";
            let healthText = "";
            let statusColor = "";


            if (aqi == 1) {

                aqiText = "Good";
                aqiNumber = 45;
                statusColor = "#38B000";

                healthText =
                    "Air quality is good and safe for outdoor activities.";

            }

            else if (aqi == 2) {

                aqiText = "Fair";
                aqiNumber = 72;
                statusColor = "#FFB703";

                healthText =
                    "Air quality is acceptable for most people.";

            }

            else if (aqi == 3) {

                aqiText = "Moderate";
                aqiNumber = 105;
                statusColor = "#FB8500";

                healthText =
                    "Sensitive groups should reduce outdoor activities.";

            }

            else if (aqi == 4) {

                aqiText = "Poor";
                aqiNumber = 165;
                statusColor = "#D00000";

                healthText =
                    "Avoid prolonged outdoor exposure.";

            }

            else {

                aqiText = "Very Poor";
                aqiNumber = 250;
                statusColor = "#6A040F";

                healthText =
                    "Stay indoors and wear protective masks.";

            }

            // DISPLAY AQI

            document.getElementById(
                "aqiValue"
            ).innerHTML =
                aqiNumber;


            document.getElementById(
                "aqiStatus"
            ).innerHTML =
                aqiText;


            document.getElementById(
                "aqiStatus"
            ).style.background =
                statusColor;


            document.getElementById(
                "pmValue"
            ).innerHTML =
                pm25.toFixed(0);


            document.getElementById(
                "healthWarning"
            ).innerHTML =

                `<i class="bi bi-exclamation-circle-fill"></i>
                ${healthText}`;


            // DATA.GOV.MY WEATHER WARNING

            try {

                const weatherWarningResponse =
                    await fetch(

                        "https://api.data.gov.my/weather/warning"

                    );

                const weatherWarningData =
                    await weatherWarningResponse.json();


                // CHECK WARNING

                if (

                    weatherWarningData.data &&
                    weatherWarningData.data.length > 0

                ) {

                    const latestWarning =
                        weatherWarningData.data[0];


                    // WARNING TITLE

                    const warningTitle =

                        latestWarning.title ||

                        "Weather Warning";


                    // WARNING AREA

                    const warningArea =

                        latestWarning.area ||

                        "Malaysia";


                    // DISPLAY WARNING

                    document.getElementById(
                        "weatherWarning"
                    ).innerHTML =

                        `
                        <i class="bi bi-exclamation-triangle-fill"></i>

                        <strong>${warningTitle}</strong>

                        <br>

                        Affected Area:
                        ${warningArea}
                        `;

                }

                else {

                    // NO WARNING

                    document.getElementById(
                        "weatherWarning"
                    ).innerHTML =

                        `
                        <i class="bi bi-check-circle-fill"></i>

                        No active weather warning in Malaysia.
                        `;

                }

            }

            catch (error) {

                console.log(
                    "Weather Warning Error:",
                    error
                );

            }

        }

        catch (error) {

            console.log(error);

        }

    }

);
