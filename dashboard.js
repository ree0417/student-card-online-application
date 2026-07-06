document.addEventListener("DOMContentLoaded", () => {

    const adminName = localStorage.getItem("adminName");

    if (!adminName) {
        window.location.href = "admin-login.html";
        return;
    }

    document.getElementById("welcomeAdmin").textContent =
        `Welcome, ${adminName}!`;

});