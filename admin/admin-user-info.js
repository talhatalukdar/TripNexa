let fname;
let lname;
let email;

let submitBtn = document.getElementById("a-ui-submitBtn");
let deletetBtn = document.getElementById("a-ui-deleteBtn");
let cancleBtn = document.getElementById("a-ui-cancleBtn");


submitBtn.addEventListener("click", function (event) {
    event.preventDefault();
    UI_PageValidation();
});


deletetBtn.addEventListener("click", function (event) {
    let confirmDelete = confirm("Are you sure you want to delete this user?");

    if(confirmDelete === true){
        alert("Successfully Deleted the User!");
        document.querySelector("form").submit();
    }

});

cancleBtn.addEventListener("click", function (event){
    document.getElementById("a-ui-fname").value = "";
    document.getElementById("a-ui-lname").value = "";
    document.getElementById("a-ui-email").value = "";

    document.getElementById("a-ui-fname-error").innerHTML = "";
    document.getElementById("a-ui-lname-error").innerHTML = "";
    document.getElementById("a-ui-email-error").innerHTML = "";

    document.getElementById("a-ui-fname").style.border = "";
    document.getElementById("a-ui-lname").style.border = "";
    document.getElementById("a-ui-email").style.border = "";
});

function UI_PageValidation(){
    fname = document.getElementById("a-ui-fname").value.trim();
    lname = document.getElementById("a-ui-lname").value.trim();
    email = document.getElementById("a-ui-email").value.trim();

    let isValid = true;



    if(fname === ""){
        document.getElementById("a-ui-fname-error").innerHTML = "*first name can't be empty";
        document.getElementById("a-ui-fname").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-ui-fname-error").innerHTML = "";
        document.getElementById("a-ui-fname").style.border = "";
    }

    if(lname === ""){
        document.getElementById("a-ui-lname-error").innerHTML = "*last name can't be empty";
        document.getElementById("a-ui-lname").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-ui-lname-error").innerHTML = "";
        document.getElementById("a-ui-lname").style.border = "";
    }

    if(email === ""){
        document.getElementById("a-ui-email-error").innerHTML = "*email can't be empty";
        document.getElementById("a-ui-email").style.border = "2px solid red";
        isValid = false;
    }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        document.getElementById("a-ui-email-error").innerHTML = "*invalid email address";
        document.getElementById("a-ui-email").style.border = "2px solid red";
        isValid = false;
    }
    else{
        document.getElementById("a-ui-email-error").innerHTML = "";
        document.getElementById("a-ui-email").style.border = "";
    }

    if(isValid === true){
        alert("Successfully Updated the User Info!");
        document.querySelector("form").submit();
    }

}