let addAdmin_FN;
let addAdmin_LN;
let addAdmin_Email;
let addAdmin_Pass;
let addAdmin_ConfirmPass;
let addAdmin_Gender;
let addAdmin_DOB;
let addAdmin_date;
let addAdmin_Mobile;


let emailValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let addAdmin_Form = document.getElementById("add-admin-form");
let addAdmin_SubmitBtn = document.getElementById("addAdmin_SubmitBtn");


addAdmin_SubmitBtn.addEventListener("click", function(event){
    event.preventDefault();
    addAdminPageValidation();
});

function addAdminPageValidation(){
    let isValid = true;
    
    addAdmin_FN = document.getElementById("addAdmin_FirstName").value.trim();
    addAdmin_LN = document.getElementById("addAdmin_LastName").value.trim();
    addAdmin_Email = document.getElementById("addAdmin_Email").value.trim();
    addAdmin_Pass = document.getElementById("addAdmin_Password").value;
    addAdmin_ConfirmPass = document.getElementById("addAdmin_ConfirmPass").value;
    addAdmin_Gender = document.getElementById("addAdmin_Gender").value;
    addAdmin_DOB = document.getElementById("addAdmin_DOB").value;
    addAdmin_Mobile = document.getElementById("addAdmin_Mobile").value.trim();

    if(addAdmin_FN === ""){
        document.getElementById("addAdmin_FN_Error").innerHTML = "*first name can't be empty";
        document.getElementById("addAdmin_FirstName").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("addAdmin_FN_Error").innerHTML = "";
        document.getElementById("addAdmin_FirstName").style.border = "";
    }

    if(addAdmin_LN === ""){
        document.getElementById("addAdmin_LN_Error").innerHTML = "*last name can't be empty";
        document.getElementById("addAdmin_LastName").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("addAdmin_LN_Error").innerHTML = "";
        document.getElementById("addAdmin_LastName").style.border = "";
    }


    if(addAdmin_Email === ""){
        document.getElementById("addAdmin_Email_Error").innerHTML = "*email can't be empty";
        document.getElementById("addAdmin_Email").style.border = "2px solid red";
        isValid = false;
    }
    else if(!emailValidation.test(addAdmin_Email)){
        document.getElementById("addAdmin_Email_Error").innerHTML = "*invalid email";
        document.getElementById("addAdmin_Email").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("addAdmin_Email_Error").innerHTML = "";
        document.getElementById("addAdmin_Email").style.border = "";
    }


    if(addAdmin_Mobile === ""){
        document.getElementById("addAdmin_Mobile_Error").innerHTML = "*mobile number can't be empty";
        document.getElementById("addAdmin_Mobile").style.border = "2px solid red";
        isValid = false;
    }
    else if(!/^01[0-9]{9}$/.test(addAdmin_Mobile)){
        document.getElementById("addAdmin_Mobile_Error").innerHTML = "*invalid mobile number";
        document.getElementById("addAdmin_Mobile").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("addAdmin_Mobile_Error").innerHTML = "";
        document.getElementById("addAdmin_Mobile").style.border = "";
    }


    if(addAdmin_Pass === ""){
        document.getElementById("addAdmin_Pass_Error").innerHTML = "*password can't be empty";
        document.getElementById("addAdmin_Password").style.border = "2px solid red";
        isValid = false;
    }
    else if(addAdmin_Pass.length < 8){
        document.getElementById("addAdmin_Pass_Error").innerHTML = "*password length can't be less than 8 characters";
        document.getElementById("addAdmin_Password").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("addAdmin_Pass_Error").innerHTML = "";
        document.getElementById("addAdmin_Password").style.border = "";
    }


    if(addAdmin_ConfirmPass === ""){
        document.getElementById("addAdmin_ConfirmPass_Error").innerHTML = "*confirm password can't be empty";
        document.getElementById("addAdmin_ConfirmPass").style.border = "2px solid red";
        isValid = false;
    }
    else if(addAdmin_Pass !== addAdmin_ConfirmPass){
        document.getElementById("addAdmin_ConfirmPass_Error").innerHTML = "password dosen't match";
        document.getElementById("addAdmin_ConfirmPass").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("addAdmin_ConfirmPass_Error").innerHTML = "*";
        document.getElementById("addAdmin_ConfirmPass").style.border = "";
    }

    if(addAdmin_Gender === ""){
        document.getElementById("addAdmin_Gender_Error").innerHTML = "*select a gender";
        document.getElementById("addAdmin_Gender").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("addAdmin_Gender_Error").innerHTML = "";
        document.getElementById("addAdmin_Gender").style.border = "";
    }

    let cDate = new Date();
    let cYear = cDate.getFullYear();
    let dobDate = new Date(addAdmin_DOB);
    let dobYear = dobDate.getFullYear();

    let age = cYear - dobYear;

    if(addAdmin_DOB === ""){
        document.getElementById("addAdmin_DOB_Error").innerHTML = "*select a date of birth";
        document.getElementById("addAdmin_DOB").style.border = "2px solid red";
        isValid = false;
    }
    else if(age < 18){
        document.getElementById("addAdmin_DOB_Error").innerHTML = "*admin must be older than 18";
        document.getElementById("addAdmin_DOB").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("addAdmin_DOB_Error").innerHTML = "";
        document.getElementById("addAdmin_DOB").style.border = "1px solid black";
    }
    

    if (isValid === true) {
        alert(
            "Confirm Admin Details\n\n" +
            "Name: " + addAdmin_FN + " " + addAdmin_LN + "\n" +
            "Email: " + addAdmin_Email + "\n" +
            "Gender: " + addAdmin_Gender
        );
    
        document.querySelector("form").submit();
    }

}