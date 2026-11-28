//AIRCARE ANALYTICS
const aqiData = [65, 72, 80, 76, 90, 85, 95];

document.addEventListener("DOMContentLoaded", () => {

    loadChart();
    loadStatistics();

});


/*CHART*/

function loadChart() {

    const canvas =
        document.getElementById("aqiChart");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    new Chart(ctx, {

        type: "line",

        data: {

            labels: [
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun"
            ],

            datasets: [

                {
                    label: "AQI",

                    data: aqiData,

                    borderColor: "#0077B6",

                    backgroundColor:
                        "rgba(0,119,182,0.15)",

                    borderWidth: 3,

                    fill: true,

                    tension: 0.4

                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: true

                }

            }

        }

    });

}


//STATISTICS

function loadStatistics() {

    const highest =
        Math.max(...aqiData);

    const lowest =
        Math.min(...aqiData);

    const average =
        (
            aqiData.reduce(
                (a, b) => a + b,
                0
            ) / aqiData.length
        ).toFixed(1);

    const highElement =
        document.getElementById(
            "highestAQI"
        );

    const lowElement =
        document.getElementById(
            "lowestAQI"
        );

    const avgElement =
        document.getElementById(
            "averageAQI"
        );

    if (highElement)
        highElement.innerHTML =
            highest;

    if (lowElement)
        lowElement.innerHTML =
            lowest;

    if (avgElement)
        avgElement.innerHTML =
            average;

}