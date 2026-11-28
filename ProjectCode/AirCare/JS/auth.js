// LOGIN PAGE

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();


            // GET INPUT

            const email =
                document.getElementById("email").value;

            const password =
                document.getElementById("password").value;


            // GET SAVED DATA

            const savedEmail =
                localStorage.getItem("email");

            const savedPassword =
                localStorage.getItem("password");


            // CHECK LOGIN

            if (

                email === savedEmail &&

                password === savedPassword

            ) {

                // SAVE LOGIN SESSION

                localStorage.setItem(

                    "aircareUser",

                    JSON.stringify({

                        email: email

                    })

                );

                alert("Login successful!");

                window.location.href =
                    "home.html";

            }

            else {

                alert("Invalid email or password!");

            }

        });

}


// REGISTER PAGE

let profileImageData = "";


const registerForm =
    document.getElementById("registerForm");


if (registerForm) {


    // IMAGE PREVIEW

    document.getElementById("profileImage")
        .addEventListener("change",
            function (e) {

                const file =
                    e.target.files[0];


                if (file) {

                    const reader =
                        new FileReader();


                    reader.onload = function () {

                        profileImageData =
                            reader.result;


                        document.getElementById(
                            "imagePreview"
                        ).src =
                            profileImageData;

                    };


                    reader.readAsDataURL(file);

                }

            });


    // REGISTER SUBMIT

    registerForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();


            // GET INPUT VALUE

            const fullname =
                document.getElementById("fullname").value;

            const email =
                document.getElementById("email").value;

            const password =
                document.getElementById("password").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;


            // PASSWORD CHECK

            if (password !== confirmPassword) {

                alert("Password does not match!");

                return;

            }


            // SAVE DATA

            localStorage.setItem(
                "fullname",
                fullname
            );

            localStorage.setItem(
                "email",
                email
            );

            localStorage.setItem(
                "password",
                password
            );


            // SAVE IMAGE

            if (profileImageData !== "") {

                localStorage.setItem(
                    "profileImage",
                    profileImageData
                );

            }


            // SUCCESS

            alert("Registration successful!");


            // REDIRECT

            window.location.href =
                "login.html";

        });

}


// PROFILE PAGE

const profileForm =
    document.getElementById("profileForm");


if (profileForm) {


    // GET SAVED DATA

    const fullname =
        localStorage.getItem("fullname");

    const email =
        localStorage.getItem("email");

    const profileImage =
        localStorage.getItem("profileImage");


    // DISPLAY HEADER

    document.getElementById(
        "displayName"
    ).innerText =

        fullname || "User";


    document.getElementById(
        "displayEmail"
    ).innerText =

        email || "user@email.com";


    // DISPLAY INPUT

    document.getElementById(
        "fullname"
    ).value =

        fullname || "";


    document.getElementById(
        "email"
    ).value =

        email || "";


    // DISPLAY IMAGE

    if (profileImage) {

        document.getElementById(
            "profilePreview"
        ).src =
            profileImage;

    }

    else {

        document.getElementById(
            "profilePreview"
        ).src =

        "https://cdn-icons-png.flaticon.com/512/847/847969.png";

    }


    // UPDATE PROFILE

    profileForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();


            // GET INPUT

            const newName =
                document.getElementById("fullname").value;

            const newEmail =
                document.getElementById("email").value;

            const newPassword =
                document.getElementById("password").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;


            // PASSWORD CHECK

            if (newPassword !== confirmPassword) {

                alert("Password does not match!");

                return;

            }


            // SAVE UPDATE

            localStorage.setItem(
                "fullname",
                newName
            );

            localStorage.setItem(
                "email",
                newEmail
            );


            if (newPassword !== "") {

                localStorage.setItem(
                    "password",
                    newPassword
                );

            }


            // UPDATE HEADER

            document.getElementById(
                "displayName"
            ).innerText =
                newName;


            document.getElementById(
                "displayEmail"
            ).innerText =
                newEmail;


            // SUCCESS

            alert("Profile updated successfully!");

        });

}