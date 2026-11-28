
// OPENWEATHER API KEY

const apiKey =
    "2d7d00e6facfb9b1644bd668f81d14a3";

// MALAYSIA HOTSPOTS

const malaysiaLocations = [

    {
        name: "Kuala Lumpur",
        lat: 3.1390,
        lng: 101.6869
    },

    {
        name: "Johor Bahru",
        lat: 1.4927,
        lng: 103.7414
    },

    {
        name: "George Town",
        lat: 5.4141,
        lng: 100.3288
    },

    {
        name: "Kuala Terengganu",
        lat: 5.3302,
        lng: 103.1408
    },

    {
        name: "Kota Bharu",
        lat: 6.1254,
        lng: 102.2381
    },

    {
        name: "Kuantan",
        lat: 3.8077,
        lng: 103.3260
    },

    {
        name: "Kuching",
        lat: 1.5533,
        lng: 110.3592
    },

    {
        name: "Kota Kinabalu",
        lat: 5.9804,
        lng: 116.0735
    }

];


// INITIALIZE MAP

const map =
    L.map("pollutionMap").setView(
        [4.5, 102],
        5
    );


// MAP TILE

L.tileLayer(

    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

    {
        attribution: "© OpenStreetMap"
    }

).addTo(map);

// CONTAINER

const hotspotContainer =
    document.getElementById(
        "hotspotContainer"
    );


// DEFAULT MESSAGE

hotspotContainer.innerHTML =

    `
<div class="community-card">

    <div class="card-top-row">

        <div class="card-location">

            <i class="bi bi-geo-alt-fill"></i>

            Pollution Details

        </div>

        <div class="status-badge">

            INFO

        </div>

    </div>

    <div class="card-description"
        style="
        margin-top:14px;
        line-height:1.8;
        ">

        Tap any pollution hotspot on the map to view detailed air quality information.

    </div>

</div>
`;

// AQI COLOR

function getAQIColor(aqi) {

    if (aqi === 1) {

        return "#38B000";

    }

    else if (aqi === 2) {

        return "#FFB703";

    }

    else if (aqi === 3) {

        return "#FB8500";

    }

    else if (aqi === 4) {

        return "#D00000";

    }

    else {

        return "#6A040F";

    }

}


// AQI STATUS

function getAQIStatus(aqi) {

    if (aqi === 1) {

        return "Good";

    }

    else if (aqi === 2) {

        return "Moderate";

    }

    else if (aqi === 3) {

        return "Poor";

    }

    else if (aqi === 4) {

        return "Dangerous";

    }

    else {

        return "Very Dangerous";

    }

}


// AQI RADIUS

function getRadius(aqi) {

    if (aqi === 1) {

        return 9000;

    }

    else if (aqi === 2) {

        return 14000;

    }

    else if (aqi === 3) {

        return 18000;

    }

    else if (aqi === 4) {

        return 22000;

    }

    else {

        return 26000;

    }

}


// LOAD AQI DATA

async function loadAQIData() {

    for (const location of malaysiaLocations) {

        try {


            // FETCH AQI

            const response =
                await fetch(

                    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${location.lat}&lon=${location.lng}&appid=${apiKey}`

                );


            const data =
                await response.json();

            // AQI

            const aqi =
                data.list[0].main.aqi;


            const pm25 =
                data.list[0].components.pm2_5;


            const color =
                getAQIColor(aqi);


            const status =
                getAQIStatus(aqi);


            const radius =
                getRadius(aqi);


            // HOTSPOT CIRCLE

            const circle =
                L.circle(

                    [location.lat, location.lng],

                    {
                        color: color,
                        fillColor: color,
                        fillOpacity: 0.65,
                        radius: radius,
                        weight: 3
                    }

                ).addTo(map);

            // CENTER MARKER

            const marker =
                L.circleMarker(

                    [location.lat, location.lng],

                    {
                        radius: 10,
                        fillColor: color,
                        color: "#ffffff",
                        weight: 3,
                        opacity: 1,
                        fillOpacity: 1
                    }

                ).addTo(map);

            // CLICK EVENT

            marker.on("click", () => {

                hotspotContainer.innerHTML =

                    `
                <div class="community-card">

                    <div class="card-top-row">

                        <div class="card-location">

                            <i class="bi bi-geo-alt-fill"></i>

                            ${location.name}

                        </div>

                        <div class="status-badge"
                            style="
                            background:${color};
                            color:white;
                        ">

                            ${status}

                        </div>

                    </div>

                    <div class="card-description"
                        style="
                        margin-top:14px;
                        line-height:1.8;
                        ">

                        Current PM2.5 concentration recorded at
                        <strong>${pm25.toFixed(1)} μg/m³</strong>.
                        Air quality condition is currently classified as
                        <strong>${status}</strong>.

                    </div>

                </div>
                `;

            });

        }

        catch (error) {

            console.log(
                "AQI Fetch Error:",
                error
            );

        }

    }

}


loadAQIData();