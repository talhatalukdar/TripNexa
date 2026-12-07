let Name;
let email;
let phone;
let pass;
let conf_pass;
let cname;
let regNo;
let address;
let papers;

let submitBtn = document.getElementById("a-bo-submit-btn");

submitBtn.addEventListener("click", function (event) {
    event.preventDefault();
    addBO_PageValidation();
});

function addBO_PageValidation() {
    let isValid = true;

    Name = document.getElementById("a-bo-name").value.trim();
    email = document.getElementById("a-bo-email").value.trim();
    phone = document.getElementById("a-bo-phone").value.trim();
    pass = document.getElementById("a-bo-pass").value;
    conf_pass = document.getElementById("a-bo-confirm-pass").value;
    cname = document.getElementById("a-bo-cname").value.trim();
    regNo = document.getElementById("a-bo-regNo").value.trim();
    address = document.getElementById("a-bo-address").value.trim();
    papers = document.getElementById("a-bo-papers").value;

    if (Name === "") {
        document.getElementById("a-bo-name-error").innerHTML =
            "*name can't be empty";
        document.getElementById("a-bo-name").style.border = "2px solid red";
        isValid = false;
    } else {
        document.getElementById("a-bo-name-error").innerHTML = "";
        document.getElementById("a-bo-name").style.border = "1px solid black";
    }

    let emailValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.getElementById("a-bo-email-error").innerHTML = "*enter an email";
        document.getElementById("a-bo-email").style.border = "2px solid red";
        isValid = false;
    } else {
        if (!emailValidation.test(email)) {
            document.getElementById("a-bo-email-error").innerHTML = "*invalid email";
            document.getElementById("a-bo-email").style.border = "2px solid red";
            isValid = false;
        } else {
            document.getElementById("a-bo-email-error").innerHTML = "";
            document.getElementById("a-bo-email").style.border = "1px solid black";
        }
    }

    let phoneValidation = /^01[0-9]{9}$/;

    if (phone === "") {
        document.getElementById("a-bo-phone-error").innerHTML =
            "*enter a phone number";
        document.getElementById("a-bo-phone").style.border = "2px solid red";
        isValid = false;
    } 
    else if (!phoneValidation.test(phone)) {
        document.getElementById("a-bo-phone-error").innerHTML = "*invalid number";
        document.getElementById("a-bo-phone").style.border = "2px solid red";
        isValid = false;
    } 
    else {
        document.getElementById("a-bo-phone-error").innerHTML = "";
        document.getElementById("a-bo-phone").style.border = "1px solid black";
    }


    if (pass === "") {
        document.getElementById("a-bo-pass-error").innerHTML =
            "*please enter a password";
        document.getElementById("a-bo-pass").style.border = "2px solid red";
        isValid = false;
    } 
    else if (pass.length < 8) {
        document.getElementById("a-bo-pass-error").innerHTML =
            "*password can't be less than 8 characters long";
        document.getElementById("a-bo-pass").style.border = "2px solid red";
        isValid = false;
    } 
    else {
        document.getElementById("a-bo-pass-error").innerHTML = "";
        document.getElementById("a-bo-pass").style.border = "1px solid black";
    }


    if(conf_pass === ""){
        document.getElementById("a-bo-confirm-pass-error").innerHTML = "*please confirm the password";
        document.getElementById("a-bo-confirm-pass").style.border = "2px solid red";
        isValid = false;
    }
    else if(conf_pass !== pass){
        document.getElementById("a-bo-confirm-pass-error").innerHTML = "*password doesn't match";
        document.getElementById("a-bo-confirm-pass").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-bo-confirm-pass-error").innerHTML = "";
        document.getElementById("a-bo-confirm-pass").style.border = "1px solid black";
    }


    if(cname === ""){
        document.getElementById("a-bo-cname-error").innerHTML = "*please enter the company name";
        document.getElementById("a-bo-cname").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-bo-cname-error").innerHTML = "";
        document.getElementById("a-bo-cname").style.border = "1px solid black";
    }


    if(regNo === ""){
        document.getElementById("a-bo-regNo-error").innerHTML = "*please enter the co. registration no.";
        document.getElementById("a-bo-regNo").style.border = "2px solid red";
        isValid = false;
    }
    else if(regNo.length < 12 || regNo.length > 14){
        document.getElementById("a-bo-regNo-error").innerHTML = "*invalid registration no.";
        document.getElementById("a-bo-regNo").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-bo-regNo-error").innerHTML = "";
        document.getElementById("a-bo-regNo").style.border = "1px solid black";
    }


    if(address === ""){
        document.getElementById("a-bo-address-error").innerHTML = "*please enter the co. address";
        document.getElementById("a-bo-address").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-bo-address-error").innerHTML = "";
        document.getElementById("a-bo-address").style.border = "1px solid black";
    }


    if(papers === ""){
        document.getElementById("a-bo-papers-error").innerHTML = "*please submit the co. registration papers";
        document.getElementById("a-bo-papers").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-bo-papers-error").innerHTML = "";
        document.getElementById("a-bo-papers").style.border = "1px solid black";
    }


    if (isValid === true){
        alert(
            "Bus Operator added successfully!\n\n" +
            "Company Name: " + cname + "\n" +
            "Email: " + email + "\n" +
            "Phone No.: " + phone + "\n" +
            "Address: " + address
        );

        document.querySelector("form").submit();
    }
}
