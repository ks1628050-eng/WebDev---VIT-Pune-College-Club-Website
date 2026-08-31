document.getElementById("membershipForm").addEventListener("submit", function(e) {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let prn = document.getElementById("prn").value.trim();
    let department = document.getElementById("department").value;
    let year = document.getElementById("year").value;

    let gender = document.getElementsByName("gender");
    let interests = document.getElementsByName("interest");

    // Name
    if (name === "") {
        alert("Enter your name");
        e.preventDefault();
        return;
    }

    // Email
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        alert("Enter valid email");
        e.preventDefault();
        return;
    }

    // Phone
    let phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        alert("Enter valid 10-digit phone number");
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
    if (department === "") {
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

    // Interest (at least one)
    let interestSelected = false;
    for (let i of interests) {
        if (i.checked) interestSelected = true;
    }
    if (!interestSelected) {
        alert("Select at least one interest");
        e.preventDefault();
        return;
    }

    alert("Application submitted successfully!");
});