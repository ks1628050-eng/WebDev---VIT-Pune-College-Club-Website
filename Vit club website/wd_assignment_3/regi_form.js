document.getElementById("regForm").addEventListener("submit", function(e) {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let prn = document.getElementById("prn").value.trim();
    let dept = document.getElementById("dept").value;
    let year = document.getElementById("year").value;
    let reason = document.getElementById("reason").value.trim();

    let gender = document.getElementsByName("gender");
    let interest = document.getElementsByName("interest");

    // Name
    if (name === "") {
        alert("Enter your name");
        e.preventDefault();
        return;
    }

    // Email
    if (email === "") {
        alert("Enter your email");
        e.preventDefault();
        return;
    }

    // Phone
    let phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        alert("Enter valid 10 digit phone number");
        e.preventDefault();
        return;
    }

    // Gender
    let genderSelected = false;
    for (let g of gender) {
        if (g.checked) genderSelected = true;
    }
    if (!genderSelected) {
        alert("Select gender");
        e.preventDefault();
        return;
    }

    // PRN
    if (prn === "") {
        alert("Enter PRN");
        e.preventDefault();
        return;
    }

    // Department
    if (dept === "") {
        alert("Select department");
        e.preventDefault();
        return;
    }

    // Year
    if (year === "") {
        alert("Select year");
        e.preventDefault();
        return;
    }

    // Interest
    let interestSelected = false;
    for (let i of interest) {
        if (i.checked) interestSelected = true;
    }
    if (!interestSelected) {
        alert("Select at least one interest");
        e.preventDefault();
        return;
    }

    // Reason
    if (reason === "") {
        alert("Enter your reason");
        e.preventDefault();
        return;
    }

    alert("Registration Successful!");
});