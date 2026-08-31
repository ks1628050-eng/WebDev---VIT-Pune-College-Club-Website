document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        alert("All fields are required!");
    } 
    else if (password.length < 6) {
        alert("Password must be at least 6 characters!");
    } 
    else {
        alert("Form submitted successfully!");
    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password)

    alert("Data saved in local storage!");
});