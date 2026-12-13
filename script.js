
$(document).ready(function () {

    const form = $("#registrationForm");

    // Set today's date as the maximum date of birth
    const today = new Date();
    const todayString = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().slice(0, 10);

    $("#dob").attr("max", todayString);

    // Display validation error
    function showError(id, message) {
        $("#" + id + "Error").text(message);
    }

    // Clear all validation errors
    function clearErrors() {
        $(".error").text("");
    }

    // Validate all form fields
    function validateForm() {

        clearErrors();

        let isValid = true;

        const name = $("#fullName").val().trim();
        const email = $("#email").val().trim();
        const phone = $("#phone").val().trim();
        const dob = $("#dob").val();
        const gender = $("#gender").val();
        const course = $("#course").val();
        const address = $("#address").val().trim();
        const qualification = $("#qualification").val();
        const score = $("#score").val();

        // Validate name
        if (!/^[A-Za-z][A-Za-z\s.'-]{1,59}$/.test(name)) {
            showError("fullName", "Enter a valid name with at least two characters.");
            isValid = false;
        }

        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            showError("email", "Enter a valid email address.");
            isValid = false;
        }

        // Validate Indian mobile number
        if (!/^[6-9][0-9]{9}$/.test(phone)) {
            showError("phone", "Enter a valid 10-digit mobile number.");
            isValid = false;
        }

        // Validate date of birth
        if (!dob || dob > todayString) {
            showError("dob", "Choose a valid date that is not in the future.");
            isValid = false;
        }

        // Validate gender
        if (!gender) {
            showError("gender", "Choose a gender option.");
            isValid = false;
        }

        // Validate course
        if (!course) {
            showError("course", "Choose a course.");
            isValid = false;
        }

        // Validate address
        if (!address || address.length > 300) {
            showError("address", "Address is required (maximum 300 characters).");
            isValid = false;
        }

        // Validate qualification
        if (!qualification) {
            showError("qualification", "Choose your highest qualification.");
            isValid = false;
        }

        // Validate percentage or CGPA (0 to 100)
        if (
            score !== "" &&
            (
                !Number.isFinite(Number(score)) ||
                Number(score) < 0 ||
                Number(score) > 100
            )
        ) {
            showError("score", "Enter a value from 0 to 100, or leave it blank.");
            isValid = false;
        }

        // Validate declaration checkbox
        if (!$("#declaration").is(":checked")) {
            showError("declaration", "Accept the declaration to continue.");
            isValid = false;
        }

        return isValid;
    }

    // Handle form submission
    form.on("submit", function (event) {

        if (!validateForm()) {

            // Stop submission if validation fails
            event.preventDefault();

            // Scroll to the first error
            const firstError = $(".error").filter(function () {
                return $(this).text() !== "";
            }).first();

            if (firstError.length) {
                $("html, body").animate({
                    scrollTop: firstError.offset().top - 130
                }, 250);
            }
        }

        // If valid, the form submits to submit.php
    });

    // Clear errors when reset button is clicked
    $("#resetButton").on("click", function () {
        clearErrors();
    });

    // Clear individual error when the user edits a field
    $("input, select, textarea").on("input change", function () {

        const errorId = this.id + "Error";

        $("#" + errorId).text("");
    });

});
