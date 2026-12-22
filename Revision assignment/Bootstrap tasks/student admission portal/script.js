
// GET FORM ELEMENT

const admissionForm = document.getElementById("admissionForm");

const successMessage = document.getElementById("successMessage");


// FORM SUBMISSION

admissionForm.addEventListener("submit", function(event) {

    // Prevent default form submission
    event.preventDefault();

    // Check form validation
    if (!admissionForm.checkValidity()) {

        event.stopPropagation();

        admissionForm.classList.add("was-validated");

        return;
    }

    // Display success message
    successMessage.classList.remove("d-none");

    // Scroll to success message
    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Clear form after successful submission
    admissionForm.reset();

    // Remove validation styling
    admissionForm.classList.remove("was-validated");

});


// RESET BUTTON FUNCTIONALITY

admissionForm.addEventListener("reset", function() {

    successMessage.classList.add("d-none");

    admissionForm.classList.remove("was-validated");

});


// SET MAXIMUM DATE OF BIRTH TO TODAY

const dobInput = document.querySelector('input[type="date"]');

const today = new Date().toISOString().split("T")[0];

dobInput.setAttribute("max", today);
