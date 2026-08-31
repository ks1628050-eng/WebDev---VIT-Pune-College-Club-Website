document.getElementById("feedbackForm").addEventListener("submit", function(e) {

    let name = document.getElementById("name").value.trim();
    let prn = document.getElementById("prn").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();

    let gender = document.getElementsByName("gender");
    let rating = document.getElementsByName("rating");

    if (name === "") {
        alert("Enter your name");
        e.preventDefault();
        return;
    }

    if (prn === "") {
        alert("Enter PRN");
        e.preventDefault();
        return;
    }
    let phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        alert("Enter valid 10-digit phone number");
        e.preventDefault();
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        alert("Enter valid email");
        e.preventDefault();
        return;
    }

    let genderSelected = false;
    for (let g of gender) {
        if (g.checked) genderSelected = true;
    }
    if (!genderSelected) {
        alert("Select gender");
        e.preventDefault();
        return;
    }

    let ratingSelected = false;
    for (let r of rating) {
        if (r.checked) ratingSelected = true;
    }
    if (!ratingSelected) {
        alert("Rate the event");
        e.preventDefault();
        return;
    }

    alert("Form submitted successfully!");
});