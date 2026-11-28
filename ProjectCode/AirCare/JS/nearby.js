let stesenMalaysia = [];

// MAP

const map = L.map('nearbyMap')
    .setView([4.2105, 101.9758], 6);


// MAP TILE

L.tileLayer(

    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',

    {

        attribution: '© OpenStreetMap'

    }

).addTo(map);

// MARKERS ARRAY

let markers = [];

// LOAD JSON

async function loadStations() {

    const response =
        await fetch("../data/stations.json");

    stesenMalaysia =
        await response.json();

}

loadStations();

// BUILD CARD

function binaKadStesen(stesen) {

    return `

    <div class="station-card">

        <div class="station-top">

            <h4 class="station-name">

                📍 ${stesen.name}

            </h4>

            <span class="station-badge">

                ACTIVE

            </span>

        </div>


        <div class="station-info">

            <div class="station-item">

                <i class="bi bi-buildings-fill"></i>

                ${stesen.agency}

            </div>


            <div class="station-item">

                <i class="bi bi-geo-alt-fill"></i>

                ${stesen.city}, ${stesen.state}

            </div>


            <div class="station-item">

                <i class="bi bi-telephone-fill"></i>

                ${stesen.contact}

            </div>

        </div>

    </div>

    `;

}

// DISPLAY STATIONS

function paparStesen(data) {

    const bekas =
        document.getElementById(
            "stations-list"
        );


    // CLEAR OLD CARD

    bekas.innerHTML = "";


    // REMOVE OLD MARKERS

    markers.forEach(marker => {

        map.removeLayer(marker);

    });

    markers = [];


    // NO RESULT

    if (data.length === 0) {

        bekas.innerHTML = `

        <div class="empty-result">

            <h5>No Stations Found</h5>

            <p>

                No nearby monitoring stations matched your search.

            </p>

        </div>

        `;

        return;

    }


    // DISPLAY CARD

    data.forEach(stesen => {

        bekas.innerHTML +=
            binaKadStesen(stesen);


        // MAP MARKER

        const marker =

            L.marker([
                stesen.lat,
                stesen.lng
            ])

                .addTo(map)

                .bindPopup(

                    `<b>${stesen.name}</b>`

                );


        markers.push(marker);

    });

}

// SEARCH STATION

document.getElementById(
    "search-station"
).addEventListener(

    "input",

    function (e) {

        const keyword =
            e.target.value
                .toLowerCase()
                .trim();


        // EMPTY SEARCH

        if (keyword === "") {

            document.getElementById(
                "stations-list"
            ).innerHTML = `

        <div class="empty-result">

            <h5>Monitoring System Ready</h5>

            <p>

                Search location or scan GPS to discover nearby monitoring stations.

            </p>

        </div>

        `;

            return;

        }


        // FILTER RESULT

        const hasil =
            stesenMalaysia.filter(stesen =>

                stesen.name
                    .toLowerCase()
                    .includes(keyword)

                ||

                stesen.city
                    .toLowerCase()
                    .includes(keyword)

                ||

                stesen.state
                    .toLowerCase()
                    .includes(keyword)

            );


        // DISPLAY

        paparStesen(hasil);


        // MOVE MAP

        if (hasil.length > 0) {

            map.setView(

                [

                    hasil[0].lat,

                    hasil[0].lng

                ],

                9

            );

        }

    });


// GPS BUTTON

document.getElementById(
    "btn-location"
).addEventListener(

    "click",

    function () {

        const statusText =
            document.getElementById(
                "nearby-status"
            );


        statusText.innerText =
            "Detecting your GPS location...";


        navigator.geolocation
            .getCurrentPosition(

                function (position) {

                    const lat =
                        position.coords.latitude;

                    const lng =
                        position.coords.longitude;


                    // MOVE MAP

                    map.setView(
                        [lat, lng],
                        9
                    );


                    // USER LOCATION

                    const userMarker =

                        L.marker([lat, lng])

                            .addTo(map)

                            .bindPopup(
                                "Your Current Location"
                            )

                            .openPopup();


                    markers.push(userMarker);


                    // FIND NEAREST STATIONS

                    const nearestStations =

                        stesenMalaysia.map(stesen => {

                            const distance =

                                kiraJarakKm(

                                    lat,
                                    lng,

                                    stesen.lat,
                                    stesen.lng

                                );

                            return {

                                ...stesen,

                                distance

                            };

                        })

                            .sort((a, b) =>

                                a.distance - b.distance

                            )

                            .slice(0, 5);


                    // DISPLAY ONLY NEAREST

                    paparStesen(
                        nearestStations
                    );


                    statusText.innerText =

                        "Nearby monitoring stations loaded successfully.";

                },

                function () {

                    statusText.innerText =

                        "GPS access denied or unavailable.";

                }

            );

    });

// CALCULATE DISTANCE

function kiraJarakKm(

    lat1,
    lon1,
    lat2,
    lon2

) {

    const R = 6371;


    const dLat =

        (lat2 - lat1)
        * Math.PI / 180;


    const dLon =

        (lon2 - lon1)
        * Math.PI / 180;


    const a =

        Math.sin(dLat / 2)
        * Math.sin(dLat / 2)

        +

        Math.cos(lat1 * Math.PI / 180)

        *

        Math.cos(lat2 * Math.PI / 180)

        *

        Math.sin(dLon / 2)

        *

        Math.sin(dLon / 2);


    const c =

        2 * Math.atan2(
            Math.sqrt(a),
            Math.sqrt(1 - a)
        );


    return R * c;

}