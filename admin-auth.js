//=================================
// Protect Admin Pages
//=================================

const loggedIn = localStorage.getItem("adminLoggedIn");

const role = localStorage.getItem("adminRole");

if(

    loggedIn !== "true"

    ||

    role !== "Administrator"

){

    alert("Access Denied.");

    window.location.href="admin-login.html";

}

function logout(){

    localStorage.removeItem("adminLoggedIn");

    localStorage.removeItem("adminID");

    localStorage.removeItem("adminName");

    localStorage.removeItem("adminRole");

    window.location.href="admin-login.html";

}