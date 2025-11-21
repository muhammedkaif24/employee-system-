function doLogin() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (u === "admin" && p === "123") {
        localStorage.setItem("logged", "yes");
        window.location = "employees.html";
    } else {
        document.getElementById("msg").innerHTML = "Invalid credentials";
    }
}

function logout() {
    localStorage.removeItem("logged");
    window.location = "login.html";
}
