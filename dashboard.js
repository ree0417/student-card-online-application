document.addEventListener("DOMContentLoaded", () => {

    const adminName = localStorage.getItem("adminName");

    if (!adminName) {
        window.location.href = "admin-login.html";
        return;
    }

    document.getElementById("welcomeAdmin").textContent =
        `Welcome, ${adminName}!`;

});

// =====================================
// Student Dashboard
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const firstName = localStorage.getItem("first_name");

    if (!firstName) {

        window.location.href = "student-login.html";
        return;

    }

    document.getElementById("welcomeMessage").textContent =
        `Welcome, ${firstName}!`;

});
