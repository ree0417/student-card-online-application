// =====================================
// Student/Admin Login
// =====================================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    try {

        // ================================
        // Find user
        // ================================

        const { data: user, error } = await db
            .from("users")
            .select("*")
            .eq("email", email)
            .single();

        if (error || !user) {
            alert("Invalid email or password.");
            return;
        }

        // ================================
        // Check password
        // ================================

        if (user.password !== password) {
            alert("Invalid email or password.");
            return;
        }

        // ================================
        // Get role
        // ================================

        const { data: role, error: roleError } = await db
            .from("roles")
            .select("*")
            .eq("role_id", user.role_id)
            .single();

        if (roleError) {
            alert("Role not found.");
            return;
        }

        // ================================
        // Save session
        // ================================

        localStorage.setItem("user_id", user.user_id);
        localStorage.setItem("first_name", user.first_name);
        localStorage.setItem("last_name", user.last_name);
        localStorage.setItem("email", user.email);
        localStorage.setItem("role", role.role_name);
        localStorage.setItem("adminName", user.first_name + " " + user.last_name);

        // ================================
        // Redirect
        // ================================

        if (role.role_name === "Student") {

            window.location.href = "student-dashboard.html";

        }
        else if (role.role_name === "Administrator") {

            window.location.href = "admin-dashboard.html";

        }
        else{

            alert("Unknown role.");

        }

    }
    catch (err) {

        console.error(err);

        alert("Something went wrong.");

    }

});