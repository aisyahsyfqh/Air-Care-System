
// NOTIFICATIONS
function toggleNotification() {

    Swal.fire({

        width: "320px",

        padding: "1.5em",

        customClass: {

            popup: "small-popup"

        },

        title: "Enable Notifications?",

        text: "Allow airCare to send AQI alerts and air quality updates.",

        icon: "question",

        showCancelButton: true,

        confirmButtonColor: "#0077B6",

        cancelButtonColor: "#d33",

        confirmButtonText: "Allow",

        cancelButtonText: "Deny",

        background: "#FFFFFF",

        color: "#333"

    }).then((result) => {

        if (result.isConfirmed) {

            localStorage.setItem(
                "notification",
                "enabled"
            );

            Swal.fire({

                width: "300px",

                padding: "1.5em",

                customClass: {

                    popup: "small-popup"

                },

                title: "Enabled!",

                text: "Notifications enabled successfully.",

                icon: "success",

                confirmButtonColor: "#0077B6",

                background: "#FFFFFF",

                color: "#333"

            });

        }

        else {

            localStorage.setItem(
                "notification",
                "disabled"
            );

            Swal.fire({

                width: "300px",

                padding: "1.5em",

                customClass: {

                    popup: "small-popup"

                },

                title: "Disabled",

                text: "Notifications disabled.",

                icon: "info",

                confirmButtonColor: "#0077B6",

                background: "#FFFFFF",

                color: "#333"

            });

        }

    });

}


// LOCATION PERMISSION

function requestLocation() {

    Swal.fire({

        width: "320px",

        padding: "1.5em",

        customClass: {

            popup: "small-popup"

        },

        title: "Enable Location Access?",

        text: "Allow airCare to access your current location for live AQI monitoring.",

        icon: "question",

        showCancelButton: true,

        confirmButtonColor: "#0077B6",

        cancelButtonColor: "#d33",

        confirmButtonText: "Allow",

        cancelButtonText: "Deny",

        background: "#FFFFFF",

        color: "#333"

    }).then((result) => {

        if (result.isConfirmed) {

            navigator.geolocation.getCurrentPosition(

                function (position) {

                    Swal.fire({

                        width: "300px",

                        padding: "1.5em",

                        customClass: {

                            popup: "small-popup"

                        },

                        title: "Location Enabled!",

                        text: "Location access granted successfully.",

                        icon: "success",

                        confirmButtonColor: "#0077B6",

                        background: "#FFFFFF",

                        color: "#333"

                    });

                },

                function (error) {

                    Swal.fire({

                        width: "300px",

                        padding: "1.5em",

                        customClass: {

                            popup: "small-popup"

                        },

                        title: "Access Denied",

                        text: "Browser denied location access.",

                        icon: "error",

                        confirmButtonColor: "#0077B6",

                        background: "#FFFFFF",

                        color: "#333"

                    });

                }

            );

        }

        else {

            Swal.fire({

                width: "300px",

                padding: "1.5em",

                customClass: {

                    popup: "small-popup"

                },

                title: "Permission Denied",

                text: "Location access was not enabled.",

                icon: "info",

                confirmButtonColor: "#0077B6",

                background: "#FFFFFF",

                color: "#333"

            });

        }

    });

}

// ABOUT AIRCARE

function showAbout() {

    Swal.fire({

        width: "340px",

        padding: "1.5em",

        customClass: {

            popup: "small-popup"

        },

        title: "About airCare",

        html: `

        <div style="text-align:left; line-height:1.6; font-size:14px;">

        <b>Version 1.0</b><br><br>

        airCare is a smart air pollution awareness application developed to help users monitor current air quality conditions in real time based on their location.<br><br>

        The application provides live AQI readings, temperature, humidity levels, and health recommendations to increase environmental awareness among communities.<br><br>

        Users can monitor surrounding pollution conditions and make healthier decisions for outdoor activities based on air quality levels.<br><br>

        <b>Technologies Used:</b><br>
        • HTML<br>
        • CSS<br>
        • JavaScript<br>
        • Bootstrap<br>
        • OpenWeather API

        </div>

        `,

        icon: "info",

        confirmButtonColor: "#0077B6",

        background: "#FFFFFF",

        color: "#333"

    });

}


// DELETE ACCOUNT

function deleteAccount() {

    Swal.fire({

        width: "320px",

        padding: "1.5em",

        customClass: {

            popup: "small-popup"

        },

        title: "Delete Account?",

        text: "This action will permanently remove your account and saved data.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#d33",

        cancelButtonColor: "#0077B6",

        confirmButtonText: "Yes, Delete",

        cancelButtonText: "Cancel",

        background: "#FFFFFF",

        color: "#333"

    }).then((result) => {

        if (result.isConfirmed) {

            localStorage.clear();

            Swal.fire({

                width: "300px",

                padding: "1.5em",

                customClass: {

                    popup: "small-popup"

                },

                title: "Account Deleted",

                text: "Your account has been deleted successfully.",

                icon: "success",

                confirmButtonColor: "#0077B6",

                background: "#FFFFFF",

                color: "#333"

            }).then(() => {

                window.location.href =
                    "register.html";

            });

        }

    });

}

// LOGOUT

function logoutUser() {

    Swal.fire({

        width: "320px",

        padding: "1.5em",

        customClass: {

            popup: "small-popup"

        },

        title: "Logout?",

        text: "Are you sure you want to logout from airCare?",

        icon: "question",

        showCancelButton: true,

        confirmButtonColor: "#0077B6",

        cancelButtonColor: "#d33",

        confirmButtonText: "Logout",

        cancelButtonText: "Cancel",

        background: "#FFFFFF",

        color: "#333"

    }).then((result) => {

        if (result.isConfirmed) {

            Swal.fire({

                width: "300px",

                padding: "1.5em",

                customClass: {

                    popup: "small-popup"

                },

                title: "Logged Out",

                text: "You have been logged out successfully.",

                icon: "success",

                confirmButtonColor: "#0077B6",

                background: "#FFFFFF",

                color: "#333"

            }).then(() => {

                window.location.href =
                    "login.html";

            });

        }

    });

}