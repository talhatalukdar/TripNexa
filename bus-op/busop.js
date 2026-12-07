//   1. Helper func


function getValue(id) {
    return document.getElementById(id).value.trim();
}

// wrong input: write the message + red border   (UPDATE)
function showError(id, message) {
    document.getElementById(id + "_error").innerText = message;
    document.getElementById(id).className = "bo_input bo_input_error";
    return false;
}

// right input: remove the message + green border   (UPDATE)
function showSuccess(id) {
    document.getElementById(id + "_error").innerText = "";
    document.getElementById(id).className = "bo_input bo_input_ok";
    return true;
}

// true if the text has a number (0-9) in it
function hasNumber(text) {
    for (var i = 0; i < text.length; i++) {
        if (text[i] !== " " && !isNaN(text[i])) {
            return true;
        }
    }
    return false;
}



//    2. MESSAGES
  

var topBox = null;      // the message box at the top of the screen
var topTimer;

// message at the top-middle of the screen (type = "bo_message_success" or "bo_message_error")
function showTopMessage(message, type) {

    // REMOVE: the old message box
    if (topBox !== null) {
        clearTimeout(topTimer);
        document.body.removeChild(topBox);
    }

    // ADD: the new message box
    topBox = document.createElement("div");
    topBox.className = "bo_top_message " + type;
    topBox.innerText = message;
    document.body.appendChild(topBox);

    // REMOVE: after 3 seconds
    topTimer = setTimeout(function () {
        document.body.removeChild(topBox);
        topBox = null;
    }, 3000);
}

// message above the submit button   (UPDATE)
function showFormMessage(form, message, type) {
    var box = form.getElementsByClassName("bo_form_message")[0];
    box.innerText = message;
    box.className = "bo_form_message " + type;
}

// the message above the button goes away when the user types again
function clearMessageOnTyping(form) {
    form.addEventListener("input", function () {
        showFormMessage(form, "", "");
    });
    form.addEventListener("change", function () {
        showFormMessage(form, "", "");
    });
}

// wrong form  -> red messages
// right form  -> confirm box (OK / Cancel) -> green messages
// returns true only when the user presses OK
function finishForm(form, valid, question, successMessage) {
    if (valid === false) {
        showFormMessage(form, "Please fill all the fields correctly.", "bo_message_error");
        showTopMessage("Please fill all the fields correctly.", "bo_message_error");
        return false;
    }

    if (confirm(question) === false) {
        showFormMessage(form, "", "");
        return false;
    }

    showFormMessage(form, successMessage, "bo_message_success");
    showTopMessage(successMessage, "bo_message_success");
    return true;
}

// empty the form and remove the red / green borders   (UPDATE)
function clearForm(form) {
    form.reset();

    var inputs = form.getElementsByClassName("bo_input");
    for (var i = 0; i < inputs.length; i++) {
        inputs[i].className = "bo_input";
    }

    var errors = form.getElementsByClassName("bo_error");
    for (var j = 0; j < errors.length; j++) {
        errors[j].innerText = "";
    }
}


//    3. FIELD CHECKS   (true = right, false = wrong)
   

// select box, date, time: must not be empty
function checkEmpty(id, message) {
    if (getValue(id) === "") {
        return showError(id, message);
    }
    return showSuccess(id);
}

// text with a minimum length (company name, address, bus name ...)
function checkText(id, label, minLength) {
    var value = getValue(id);

    if (value === "") {
        return showError(id, "Please enter the " + label + ".");
    }
    if (value.length < minLength) {
        return showError(id, "The " + label + " must be at least " + minLength + " characters. You entered " + value.length + ".");
    }
    return showSuccess(id);
}

// name / place: minimum length and no numbers
function checkLetters(id, label, minLength) {
    var value = getValue(id);

    if (value === "") {
        return showError(id, "Please enter the " + label + ".");
    }
    if (value.length < minLength) {
        return showError(id, "The " + label + " must be at least " + minLength + " characters. You entered " + value.length + ".");
    }
    if (hasNumber(value)) {
        return showError(id, "The " + label + " can't have numbers.");
    }
    return showSuccess(id);
}

function checkEmail(id) {
    var value = getValue(id);

    if (value === "") {
        return showError(id, "Please enter the email address.");
    }
    if (value.indexOf(" ") !== -1) {
        return showError(id, "The email address can't have spaces.");
    }
    if (value.indexOf("@") === -1) {
        return showError(id, "Please include an '@' in the email address. '" + value + "' is missing an '@'.");
    }

    var parts = value.split("@");

    if (parts.length > 2) {
        return showError(id, "Please use only one '@' in the email address.");
    }
    if (parts[0] === "") {
        return showError(id, "Please enter a part followed by '@'. '" + value + "' is incomplete.");
    }
    if (parts[1] === "") {
        return showError(id, "Please enter a part following '@'. '" + value + "' is incomplete.");
    }
    if (parts[1].indexOf(".") === -1) {
        return showError(id, "Please include a '.' after the '@' (example: gmail.com).");
    }
    if (parts[1][0] === "." || parts[1][parts[1].length - 1] === ".") {
        return showError(id, "'.' is used at a wrong position in '" + parts[1] + "'.");
    }
    return showSuccess(id);
}

// Bangladesh mobile number: 11 digits, starts with 01
function checkPhone(id) {
    var value = getValue(id);

    if (value === "") {
        return showError(id, "Please enter the phone number.");
    }
    if (isNaN(value)) {
        return showError(id, "The phone number can only have digits.");
    }
    if (value.length !== 11) {
        return showError(id, "The phone number must be 11 digits. You entered " + value.length + ".");
    }
    if (value.substring(0, 2) !== "01") {
        return showError(id, "The phone number must start with 01.");
    }
    return showSuccess(id);
}

function checkPassword(id) {
    var value = document.getElementById(id).value;

    if (value === "") {
        return showError(id, "Please enter a password.");
    }
    if (value.length < 8) {
        return showError(id, "The password must be at least 8 characters. You entered " + value.length + ".");
    }
    if (!hasNumber(value)) {
        return showError(id, "The password must have at least one number.");
    }
    return showSuccess(id);
}

function checkConfirmPassword(passwordId, confirmId) {
    var password = document.getElementById(passwordId).value;
    var confirmPassword = document.getElementById(confirmId).value;

    if (confirmPassword === "") {
        return showError(confirmId, "Please confirm the password.");
    }
    if (confirmPassword !== password) {
        return showError(confirmId, "The passwords do not match.");
    }
    return showSuccess(confirmId);
}

// whole number between min and max (seats, fare)
function checkNumber(id, label, min, max) {
    var value = getValue(id);

    if (value === "") {
        return showError(id, "Please enter the " + label + ".");
    }
    if (isNaN(value)) {
        return showError(id, "The " + label + " must be a number.");
    }
    if (value.indexOf(".") !== -1) {
        return showError(id, "The " + label + " must be a whole number.");
    }
    if (Number(value) < min || Number(value) > max) {
        return showError(id, "The " + label + " must be between " + min + " and " + max + ".");
    }
    return showSuccess(id);
}

// registration papers: a file must be selected (pdf / jpg / png)
function checkFile(id) {
    var value = getValue(id);

    if (value === "") {
        return showError(id, "Please select the registration papers.");
    }

    var extension = value.substring(value.lastIndexOf(".") + 1).toLowerCase();

    if (extension !== "pdf" && extension !== "jpg" && extension !== "jpeg" && extension !== "png") {
        return showError(id, "Only PDF, JPG or PNG file is allowed.");
    }
    return showSuccess(id);
}

//    4. REGISTRATION FORM
   
function checkRegistration() {
    var valid = true;

    if (!checkLetters("bo_reg_name", "name", 3)) { valid = false; }
    if (!checkEmail("bo_reg_email")) { valid = false; }
    if (!checkPhone("bo_reg_phone")) { valid = false; }
    if (!checkPassword("bo_reg_pass")) { valid = false; }
    if (!checkConfirmPassword("bo_reg_pass", "bo_reg_confirm_pass")) { valid = false; }
    if (!checkText("bo_reg_cname", "company name", 2)) { valid = false; }
    if (!checkText("bo_reg_regno", "registration number", 6)) { valid = false; }
    if (!checkText("bo_reg_address", "company address", 5)) { valid = false; }
    if (!checkFile("bo_reg_papers")) { valid = false; }

    return valid;
}

var regForm = document.getElementById("bo_reg_form");

if (regForm) {

    // live check
    document.getElementById("bo_reg_name").addEventListener("input", function () {
        checkLetters("bo_reg_name", "name", 3);
    });
    document.getElementById("bo_reg_email").addEventListener("input", function () {
        checkEmail("bo_reg_email");
    });
    document.getElementById("bo_reg_phone").addEventListener("input", function () {
        checkPhone("bo_reg_phone");
    });
    document.getElementById("bo_reg_pass").addEventListener("input", function () {
        checkPassword("bo_reg_pass");
        if (getValue("bo_reg_confirm_pass") !== "") {
            checkConfirmPassword("bo_reg_pass", "bo_reg_confirm_pass");
        }
    });
    document.getElementById("bo_reg_confirm_pass").addEventListener("input", function () {
        checkConfirmPassword("bo_reg_pass", "bo_reg_confirm_pass");
    });
    document.getElementById("bo_reg_cname").addEventListener("input", function () {
        checkText("bo_reg_cname", "company name", 2);
    });
    document.getElementById("bo_reg_regno").addEventListener("input", function () {
        checkText("bo_reg_regno", "registration number", 6);
    });
    document.getElementById("bo_reg_address").addEventListener("input", function () {
        checkText("bo_reg_address", "company address", 5);
    });
    document.getElementById("bo_reg_papers").addEventListener("change", function () {
        checkFile("bo_reg_papers");
    });

    clearMessageOnTyping(regForm);

    // submit
    regForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var valid = checkRegistration();

        if (finishForm(regForm, valid, "Do you want to submit the registration?", "Registration submitted! Please wait for admin approval.")) {
            clearForm(regForm);
        }
    });
}



//    5. BUS FORMS  (add bus / edit bus)
//    p = "bo_add_bus" or "bo_edit_bus"
  

function checkBus(p) {
    var valid = true;

    if (!checkText(p + "_name", "bus name", 3)) { valid = false; }
    if (!checkText(p + "_regno", "registration number", 6)) { valid = false; }
    if (!checkText(p + "_model", "bus model", 2)) { valid = false; }
    if (!checkEmpty(p + "_type", "Please select a bus type.")) { valid = false; }
    if (!checkNumber(p + "_seats", "total seats", 10, 60)) { valid = false; }
    if (!checkEmpty(p + "_status", "Please select a status.")) { valid = false; }

    return valid;
}

// live check
function liveBus(p) {
    document.getElementById(p + "_name").addEventListener("input", function () {
        checkText(p + "_name", "bus name", 3);
    });
    document.getElementById(p + "_regno").addEventListener("input", function () {
        checkText(p + "_regno", "registration number", 6);
    });
    document.getElementById(p + "_model").addEventListener("input", function () {
        checkText(p + "_model", "bus model", 2);
    });
    document.getElementById(p + "_type").addEventListener("change", function () {
        checkEmpty(p + "_type", "Please select a bus type.");
    });
    document.getElementById(p + "_seats").addEventListener("input", function () {
        checkNumber(p + "_seats", "total seats", 10, 60);
    });
    document.getElementById(p + "_status").addEventListener("change", function () {
        checkEmpty(p + "_status", "Please select a status.");
    });
}

var addBusForm = document.getElementById("bo_add_bus_form");

if (addBusForm) {
    liveBus("bo_add_bus");
    clearMessageOnTyping(addBusForm);

    addBusForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var valid = checkBus("bo_add_bus");

        if (finishForm(addBusForm, valid, "Do you want to add this bus?", "Bus added successfully!")) {
            clearForm(addBusForm);
        }
    });
}

var editBusForm = document.getElementById("bo_edit_bus_form");

if (editBusForm) {
    liveBus("bo_edit_bus");
    clearMessageOnTyping(editBusForm);

    editBusForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var valid = checkBus("bo_edit_bus");

        finishForm(editBusForm, valid, "Do you want to update this bus?", "Bus information updated successfully!");
    });
}

//    6. SCHEDULE FORMS  (add schedule / edit schedule)
//    p = "bo_add_sch" or "bo_edit_sch"
   

// destination can't be same as the departure point
function checkScheduleTo(p) {
    var valid = checkLetters(p + "_to", "destination", 2);

    if (valid && getValue(p + "_to").toLowerCase() === getValue(p + "_from").toLowerCase()) {
        return showError(p + "_to", "The destination can't be same as the departure point.");
    }
    return valid;
}

// arrival date can't be before the journey date
function checkScheduleArrivalDate(p) {
    var valid = checkEmpty(p + "_adate", "Please select the arrival date.");
    var journeyDate = getValue(p + "_jdate");

    if (valid && journeyDate !== "" && getValue(p + "_adate") < journeyDate) {
        return showError(p + "_adate", "The arrival date can't be before the journey date.");
    }
    return valid;
}

// same day: the arrival time must be after the departure time
function checkScheduleArrivalTime(p) {
    var valid = checkEmpty(p + "_atime", "Please select the arrival time.");
    var journeyDate = getValue(p + "_jdate");
    var departureTime = getValue(p + "_dtime");

    if (valid && journeyDate !== "" && journeyDate === getValue(p + "_adate") && departureTime !== "" && getValue(p + "_atime") <= departureTime) {
        return showError(p + "_atime", "The arrival time must be after the departure time.");
    }
    return valid;
}

function checkSchedule(p) {
    var valid = true;

    if (!checkEmpty(p + "_bus", "Please select a bus.")) { valid = false; }
    if (!checkLetters(p + "_from", "departure point", 2)) { valid = false; }
    if (!checkScheduleTo(p)) { valid = false; }
    if (!checkEmpty(p + "_jdate", "Please select the journey date.")) { valid = false; }
    if (!checkEmpty(p + "_dtime", "Please select the departure time.")) { valid = false; }
    if (!checkScheduleArrivalDate(p)) { valid = false; }
    if (!checkScheduleArrivalTime(p)) { valid = false; }
    if (!checkNumber(p + "_fare", "ticket fare", 1, 20000)) { valid = false; }

    // only the add form has available seats
    if (document.getElementById(p + "_seats") !== null) {
        if (!checkNumber(p + "_seats", "available seats", 1, 60)) { valid = false; }
    }

    return valid;
}

// live check
function liveSchedule(p) {
    document.getElementById(p + "_bus").addEventListener("change", function () {
        checkEmpty(p + "_bus", "Please select a bus.");
    });

    document.getElementById(p + "_from").addEventListener("input", function () {
        checkLetters(p + "_from", "departure point", 2);
        if (getValue(p + "_to") !== "") {
            checkScheduleTo(p);
        }
    });

    document.getElementById(p + "_to").addEventListener("input", function () {
        checkScheduleTo(p);
    });

    document.getElementById(p + "_jdate").addEventListener("change", function () {
        checkEmpty(p + "_jdate", "Please select the journey date.");
        if (getValue(p + "_adate") !== "") {
            checkScheduleArrivalDate(p);
        }
        if (getValue(p + "_atime") !== "") {
            checkScheduleArrivalTime(p);
        }
    });

    document.getElementById(p + "_dtime").addEventListener("change", function () {
        checkEmpty(p + "_dtime", "Please select the departure time.");
        if (getValue(p + "_atime") !== "") {
            checkScheduleArrivalTime(p);
        }
    });

    document.getElementById(p + "_adate").addEventListener("change", function () {
        checkScheduleArrivalDate(p);
        if (getValue(p + "_atime") !== "") {
            checkScheduleArrivalTime(p);
        }
    });

    document.getElementById(p + "_atime").addEventListener("change", function () {
        checkScheduleArrivalTime(p);
    });

    document.getElementById(p + "_fare").addEventListener("input", function () {
        checkNumber(p + "_fare", "ticket fare", 1, 20000);
    });

    if (document.getElementById(p + "_seats") !== null) {
        document.getElementById(p + "_seats").addEventListener("input", function () {
            checkNumber(p + "_seats", "available seats", 1, 60);
        });
    }
}

var tripNumber = 106;   // last trip in the table is TRP106

// UPDATE: number of schedules
function updateCount() {
    var rows = document.getElementById("bo_schedule_body").rows;
    document.getElementById("bo_count").innerText = rows.length;
}

// REMOVE: delete the row of the clicked Remove link
function removeRow(event) {
    event.preventDefault();

    var row = event.target.parentNode.parentNode;   // a -> td -> tr

    if (confirm("Do you want to remove this schedule?")) {
        row.parentNode.removeChild(row);
        updateCount();
        showTopMessage("Schedule removed successfully!", "bo_message_success");
    }
}

// ADD: one new cell in a row
function addCell(row, text) {
    var cell = document.createElement("td");
    cell.innerText = text;
    row.appendChild(cell);
}

// ADD: new row in the schedule table
function addScheduleRow() {
    var row = document.createElement("tr");
    var bus = document.getElementById("bo_add_sch_bus");

    tripNumber = tripNumber + 1;

    addCell(row, "TRP" + tripNumber);
    addCell(row, bus.options[bus.selectedIndex].text);
    addCell(row, getValue("bo_add_sch_from"));
    addCell(row, getValue("bo_add_sch_to"));
    addCell(row, getValue("bo_add_sch_jdate"));
    addCell(row, getValue("bo_add_sch_dtime"));
    addCell(row, getValue("bo_add_sch_atime"));
    addCell(row, getValue("bo_add_sch_fare"));
    addCell(row, getValue("bo_add_sch_seats"));

    var actionCell = document.createElement("td");
    actionCell.className = "bo_action_cell";
    actionCell.innerHTML = '<a href="busop-edit-schedule.html">Edit</a> | ' +
        '<a href="busop-seat-management.html">Manage Seats</a> | ' +
        '<a href="busop-passenger-list.html">Passengers</a> | ' +
        '<a href="#" class="bo_remove_link">Remove</a>';
    row.appendChild(actionCell);

    document.getElementById("bo_schedule_body").appendChild(row);

    // the new Remove link also needs a click listener
    actionCell.getElementsByClassName("bo_remove_link")[0].addEventListener("click", removeRow);

    updateCount();
}

var addScheduleForm = document.getElementById("bo_add_sch_form");

if (addScheduleForm) {
    liveSchedule("bo_add_sch");
    clearMessageOnTyping(addScheduleForm);

    // Remove links that are already in the table
    var removeLinks = document.getElementsByClassName("bo_remove_link");
    for (var i = 0; i < removeLinks.length; i++) {
        removeLinks[i].addEventListener("click", removeRow);
    }

    addScheduleForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var valid = checkSchedule("bo_add_sch");

        if (finishForm(addScheduleForm, valid, "Do you want to add this schedule?", "Schedule added successfully!")) {
            addScheduleRow();
            clearForm(addScheduleForm);
        }
    });
}

var editScheduleForm = document.getElementById("bo_edit_sch_form");

if (editScheduleForm) {
    liveSchedule("bo_edit_sch");
    clearMessageOnTyping(editScheduleForm);

    editScheduleForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var valid = checkSchedule("bo_edit_sch");

        finishForm(editScheduleForm, valid, "Do you want to update this schedule?", "Schedule updated successfully!");
    });
}


//    7. PROFILE FORM
   
function checkProfile() {
    var valid = true;

    if (!checkLetters("bo_profile_name", "name", 3)) { valid = false; }
    if (!checkEmail("bo_profile_email")) { valid = false; }
    if (!checkPhone("bo_profile_phone")) { valid = false; }
    if (!checkText("bo_profile_address", "company address", 5)) { valid = false; }

    return valid;
}

var profileForm = document.getElementById("bo_profile_form");

if (profileForm) {

    // live check
    document.getElementById("bo_profile_name").addEventListener("input", function () {
        checkLetters("bo_profile_name", "name", 3);
    });
    document.getElementById("bo_profile_email").addEventListener("input", function () {
        checkEmail("bo_profile_email");
    });
    document.getElementById("bo_profile_phone").addEventListener("input", function () {
        checkPhone("bo_profile_phone");
    });
    document.getElementById("bo_profile_address").addEventListener("input", function () {
        checkText("bo_profile_address", "company address", 5);
    });

    clearMessageOnTyping(profileForm);

    profileForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var valid = checkProfile();

        finishForm(profileForm, valid, "Do you want to update your profile?", "Profile updated successfully!");
    });
}
