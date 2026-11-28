document.addEventListener("DOMContentLoaded", () => {

    loadAirQuality();

});

async function loadAirQuality() {

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            const lat =
                position.coords.latitude;

            const lon =
                position.coords.longitude;

            try {

                const airData =
                    await AirCareAPI.getAirQuality(lat, lon);

                renderAirQuality(airData);

            }

            catch (error) {

                console.error(error);

            }

        },

        (error) => {

            console.error(error);

            alert(
                "Location access is required."
            );

        }

    );

}

function renderAirQuality(data) {

    const pollution =
        data.list[0];

    const components =
        pollution.components;

    const aqi =
        pollution.main.aqi;

    document.getElementById("pm25").innerHTML =
        components.pm2_5.toFixed(1);

    document.getElementById("pm10").innerHTML =
        components.pm10.toFixed(1);

    document.getElementById("no2").innerHTML =
        components.no2.toFixed(1);

    document.getElementById("so2").innerHTML =
        components.so2.toFixed(1);

    document.getElementById("o3").innerHTML =
        components.o3.toFixed(1);

    document.getElementById("co").innerHTML =
        components.co.toFixed(1);

    let status;
    let advice;
    let number;
    let color;

    switch (aqi) {

        case 1:

            status = "Good";
            advice =
                "Air quality is healthy and suitable for outdoor activities.";

            number = 45;
            color = "#38B000";

            break;

        case 2:

            status = "Moderate";
            advice =
                "Sensitive groups should reduce prolonged outdoor exposure.";

            number = 72;
            color = "#FFB703";

            break;

        case 3:

            status = "Unhealthy";
            advice =
                "Limit outdoor activities and consider wearing a mask.";

            number = 120;
            color = "#FB8500";

            break;

        case 4:

            status = "Very Unhealthy";
            advice =
                "Avoid outdoor activities whenever possible.";

            number = 180;
            color = "#D00000";

            break;

        default:

            status = "Hazardous";
            advice =
                "Remain indoors and avoid exposure to outdoor air.";

            number = 250;
            color = "#6A040F";

    }

    document.getElementById("aqiNumber").innerHTML =
        number;

    document.getElementById("aqiStatus").innerHTML =
        status;

    document.getElementById("aqiStatus").style.background =
        color;

    document.getElementById("healthAdvice").innerHTML =
        advice;

}