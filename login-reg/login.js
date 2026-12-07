let email;
let password;

let loginbtn = document.getElementById("l-loginbtn");

loginbtn.addEventListener("click", function (event) {
    event.preventDefault();
    loginValidation();
});

function loginValidation() {
    let dummyLogin = 0;

    email = document.getElementById("l-email").value.trim();
    password = document.getElementById("l-password").value;

    if (email === "") {
        document.getElementById("l-email-error").innerHTML = "*write the email";
        document.getElementById("l-email").style.border = "2.5px solid red";
    }
    else {
        dummyLogin += 1;
        document.getElementById("l-email-error").innerHTML = "";
        document.getElementById("l-email").style.border = "";
    }

    if (password === "") {
        document.getElementById("l-password-error").innerHTML = "*password is empty!";
        document.getElementById("l-password").style.border = "2.5px solid red";
    }
    else {
        dummyLogin += 1;
        document.getElementById("l-password-error").innerHTML = "";
        document.getElementById("l-password").style.border = "";
    }

    if (dummyLogin === 2) {
        if (email === "admin@gmail.com" && password === "admin123") {
            alert("Successful login!");
            window.location.href = "../admin/admin.html";
        }
        else if (email === "passenger@gmail.com" && password === "passenger123") {
            alert("Successful login!");
            window.location.href = "../passenger/passenger_dashboard.html";
        }
        else if (email === "busop@gmail.com" && password === "busop123") {
            alert("Successful login!");
            window.location.href = "../bus-op/busop.html";
        }
        else {
            alert("Email or Password is wrong! Try again!");
        }
    }
}



