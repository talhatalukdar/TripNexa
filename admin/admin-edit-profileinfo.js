let fname;
let lname;
let email;
let phone;
let gender;
let dob;

let submitBtn1 = document.getElementById("a-ep-s-btn");

submitBtn1.addEventListener("click", function (event) {
    event.preventDefault();
    addEP_PageValidation();
});

function addEP_PageValidation(){

    let isValid = true;

    fname = document.getElementById("a-ep-fname").value.trim();
    lname = document.getElementById("a-ep-lname").value.trim();
    email = document.getElementById("a-ep-email").value.trim();
    phone = document.getElementById("a-ep-phone").value.trim();
    gender = document.getElementById("a-ep-gender").value;
    dob = document.getElementById("a-ep-dob").value;


    if(fname === ""){
        document.getElementById("a-ep-fname-error").innerHTML = "*first name can't be empty";
        document.getElementById("a-ep-fname").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-ep-fname-error").innerHTML = "";
        document.getElementById("a-ep-fname").style.border = "";
    }


    if(lname === ""){
        document.getElementById("a-ep-lname-error").innerHTML = "*last name can't be empty";
        document.getElementById("a-ep-lname").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-ep-lname-error").innerHTML = "";
        document.getElementById("a-ep-lname").style.border = "";
    }

    let emailValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.getElementById("a-ep-email-error").innerHTML = "*enter an email";
        document.getElementById("a-ep-email").style.border = "2px solid red";
        isValid = false;
    }
    else if (!emailValidation.test(email)) {
        document.getElementById("a-ep-email-error").innerHTML = "*invalid email";
        document.getElementById("a-ep-email").style.border = "2px solid red";
        isValid = false;
    }
    else {
        document.getElementById("a-ep-email-error").innerHTML = "";
        document.getElementById("a-ep-email").style.border = "";
    }


    let phoneValidation = /^01[0-9]{9}$/;

    if (phone === "") {
        document.getElementById("a-ep-phone-error").innerHTML = "*enter a phone number";
        document.getElementById("a-ep-phone").style.border = "2px solid red";
        isValid = false;
    } 
    else if (!phoneValidation.test(phone)) {
        document.getElementById("a-ep-phone-error").innerHTML = "*invalid number";
        document.getElementById("a-ep-phone").style.border = "2px solid red";
        isValid = false;
    } 
    else {
        document.getElementById("a-ep-phone-error").innerHTML = "";
        document.getElementById("a-ep-phone").style.border = "";
    }


    if (gender === "") {
        document.getElementById("a-ep-gender-error").innerHTML = "*select a gender";
        document.getElementById("a-ep-gender").style.border = "2px solid red";
        isValid = false;
    } 
    else{
        document.getElementById("a-ep-gender-error").innerHTML = "";
        document.getElementById("a-ep-gender").style.border = "";
    }
    

    if (dob === "") {
        document.getElementById("a-ep-dob-error").innerHTML = "*select your date of birth";
        document.getElementById("a-ep-dob").style.border = "2px solid red";
        isValid = false;
    } 
    else if (new Date().getFullYear() - new Date(dob).getFullYear() < 18) {
        document.getElementById("a-ep-dob-error").innerHTML = "*age can't be less than 18";
        document.getElementById("a-ep-dob").style.border = "2px solid red";
        isValid = false;
    }
    else {
        document.getElementById("a-ep-dob-error").innerHTML = "";
        document.getElementById("a-ep-dob").style.border = "";
    }


    if (isValid === true){
        alert("Profile updated successfully!");

        document.querySelector("form").submit();
    }

}



let pass;
let newPass
let confirmPass;
let passMatch = false;
let currentPass = "admin123";


let verifyPassbtn = document.getElementById("a-ep-verifyPass-btn");

let newPassBtn = document.getElementById("create-new-pass-btn");

verifyPassbtn.addEventListener("click", function (event) {
    event.preventDefault();
    verifyCurrentPasss();
});

newPassBtn.addEventListener("click", function (event) {
    event.preventDefault();
    if(passMatch === false){
        alert("Please write the current password first!");
    }
});


let parentVerifyPassbtn = verifyPassbtn.parentElement;


function verifyCurrentPasss(){
    pass = document.getElementById("a-ep-pass").value;

    if(pass === ""){
        document.getElementById("a-ep-pass-error").innerHTML = "*first enter the current password";
        document.getElementById("a-ep-pass").style.border = "2px solid red";
    }
    else if(pass !== currentPass){
        document.getElementById("a-ep-pass-error").innerHTML = "*wrong password!!!";
        document.getElementById("a-ep-pass").style.border = "2px solid red";
    }
    else{
        document.getElementById("a-ep-pass-error").innerHTML = "";
        document.getElementById("a-ep-pass").style.border = "";

        parentVerifyPassbtn.removeChild(verifyPassbtn);

        document.getElementById("a-ep-pass-error").innerHTML = "✅Password Matched!";
        document.getElementById("a-ep-pass-error").style.setProperty("color", "green", "important");

        passMatch = true;

    }

    if(passMatch === true){
        newPassBtn.addEventListener("click", function (event) {
            event.preventDefault();
            newPasss();
        });
    }
}



function newPasss(){
    let isValid = true;
    newPass = document.getElementById("a-ep-new-pass").value;
    confirmPass = document.getElementById("a-ep-confirm-pass").value;

    if (newPass === "") {
        document.getElementById("a-ep-new-pass-error").innerHTML = "*please enter the new password";
        document.getElementById("a-ep-new-pass").style.border = "2px solid red";
        isValid = false;
    } 
    else if (newPass.length < 8) {
        document.getElementById("a-ep-new-pass-error").innerHTML = "*password can't be less than 8 characters long";
        document.getElementById("a-ep-new-pass").style.border = "2px solid red";
        isValid = false;
    } 
    else if (newPass === currentPass) {
        document.getElementById("a-ep-new-pass-error").innerHTML = "*previous password can't be the new password";
        document.getElementById("a-ep-new-pass").style.border = "2px solid red";
        isValid = false;
    }
    else {
        document.getElementById("a-ep-new-pass-error").innerHTML = "";
        document.getElementById("a-ep-new-pass").style.border = "1px solid black";
    }



    if (confirmPass === "") {
        document.getElementById("a-ep-confirm-pass-error").innerHTML = "*please confirm the password";
        document.getElementById("a-ep-confirm-pass").style.border = "2px solid red";
        isValid = false;
    }
    else if(confirmPass !== newPass){
        document.getElementById("a-ep-confirm-pass-error").innerHTML = "*password dosen't match";
        document.getElementById("a-ep-confirm-pass").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-ep-confirm-pass-error").innerHTML = "";
        document.getElementById("a-ep-confirm-pass").style.border = "1px solid black";
    }

    if(isValid === true){
        alert(
            "Successfully changed the password!"
        );

        document.querySelector("form").submit();
        
        document.getElementById("a-ep-pass-error").innerHTML = "";

        parentVerifyPassbtn.appendChild(verifyPassbtn);
        
        document.getElementById("a-ep-pass-error").style.setProperty("color", "red", "important");
    }
}