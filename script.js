let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    let formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || subject === "" ) {

        formMessage.innerHTML = "Please fill in all fields!";
        formMessage.style.color = "#e57373";
    } else if (!email.includes("@") || !email.includes(".")) {

        formMessage.innerHTML = "Please enter a valid email address!";
        formMessage.style.color = "#e57373";

    } else {

        formMessage.innerHTML = "Thank you! Your message has been received.";
        formMessage.style.color = "#C6A66B";

        contactForm.reset();
    }

});
