// =====================================================
// STATE COMPARISON PAGE
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    loadComparison();

    document.getElementById(
        "compareBtn"
    ).addEventListener(

        "click",

        loadComparison

    );

});


// =====================================================
// STATIC STATE AQI DATA
// =====================================================

const stateAQIData = {

    Selangor: [75, 80, 78, 82, 76, 70, 68],

    Johor: [60, 65, 63, 66, 64, 62, 61],

    Kedah: [55, 58, 60, 62, 59, 57, 56],

    Penang: [68, 70, 72, 71, 69, 67, 66],

    Perak: [64, 66, 68, 65, 63, 61, 60],

    Kelantan: [58, 60, 61, 63, 62, 60, 59],

    Terengganu: [45, 48, 50, 52, 49, 47, 46],

    Pahang: [54, 56, 57, 59, 58, 56, 55],

    Sabah: [40, 42, 44, 45, 43, 41, 40],

    Sarawak: [50, 52, 54, 55, 53, 51, 50]

};


// =====================================================
// GLOBAL CHART
// =====================================================

let comparisonChart;


// =====================================================
// LOAD COMPARISON
// =====================================================

function loadComparison() {

    const state1 =
        document.getElementById(
            "state1"
        ).value;

    const state2 =
        document.getElementById(
            "state2"
        ).value;


    const data1 =
        stateAQIData[state1];

    const data2 =
        stateAQIData[state2];


    // UPDATE CARD

    updateSummary(
        state1,
        state2,
        data1,
        data2
    );


    // UPDATE CHART

    renderChart(
        state1,
        state2,
        data1,
        data2
    );


    // UPDATE RESULT

    updateCleanerState(
        state1,
        state2,
        data1,
        data2
    );

}


// =====================================================
// UPDATE SUMMARY
// =====================================================

function updateSummary(
    state1,
    state2,
    data1,
    data2
) {

    const avg1 =
        calculateAverage(data1);

    const avg2 =
        calculateAverage(data2);


    document.getElementById(
        "stateAName"
    ).innerHTML =
        state1;


    document.getElementById(
        "stateBName"
    ).innerHTML =
        state2;


    document.getElementById(
        "stateAAvg"
    ).innerHTML =
        avg1;


    document.getElementById(
        "stateBAvg"
    ).innerHTML =
        avg2;

}


// =====================================================
// CALCULATE AVERAGE
// =====================================================

function calculateAverage(data) {

    const total =
        data.reduce(
            (a, b) => a + b,
            0
        );

    return Math.round(
        total / data.length
    );

}


// =====================================================
// UPDATE CLEANER STATE
// =====================================================

function updateCleanerState(
    state1,
    state2,
    data1,
    data2
) {

    const avg1 =
        calculateAverage(data1);

    const avg2 =
        calculateAverage(data2);


    let cleanerState;


    if (avg1 < avg2) {

        cleanerState =
            `${state1} has cleaner air quality compared to ${state2}.`;

    }

    else if (avg2 < avg1) {

        cleanerState =
            `${state2} has cleaner air quality compared to ${state1}.`;

    }

    else {

        cleanerState =
            `${state1} and ${state2} have similar air quality levels.`;

    }


    document.getElementById(
        "comparisonResult"
    ).innerHTML =
        cleanerState;

}


// =====================================================
// RENDER CHART
// =====================================================

function renderChart(
    state1,
    state2,
    data1,
    data2
) {

    const ctx =
        document.getElementById(
            "comparisonChart"
        );


    // DESTROY OLD CHART

    if (comparisonChart) {

        comparisonChart.destroy();

    }


    comparisonChart =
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

                        label: state1,

                        data: data1,

                        borderColor: "#0077B6",

                        backgroundColor:
                            "rgba(0,119,182,0.12)",

                        fill: true,

                        tension: 0.4,

                        borderWidth: 3

                    },

                    {

                        label: state2,

                        data: data2,

                        borderColor: "#FB8500",

                        backgroundColor:
                            "rgba(251,133,0,0.12)",

                        fill: true,

                        tension: 0.4,

                        borderWidth: 3

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: true,

                plugins: {

                    legend: {

                        display: true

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