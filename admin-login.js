// ======================================
// Administrator Login
// ======================================

const adminLoginForm = document.getElementById("adminLoginForm");

adminLoginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    // Validate inputs
    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    try {

        // Find administrator account
        const { data: user, error: userError } = await db
            .from("users")
            .select("*")
            .eq("email", email)
            .single();

        if (userError || !user) {
            alert("Invalid email or password.");
            return;
        }

        // Check password
        if (user.password !== password) {
            alert("Invalid email or password.");
            return;
        }

        // Get user's role
        const { data: role, error: roleError } = await db
            .from("roles")
            .select("role_name")
            .eq("role_id", user.role_id)
            .single();

        if (roleError || !role) {
            alert("Unable to determine user role.");
            return;
        }

        // Only administrators are allowed
        if (role.role_name !== "Administrator") {
            alert("Access Denied!\nOnly administrators can access this page.");
            return;
        }

        // Save session
        localStorage.setItem("adminLoggedIn", "true");
        localStorage.setItem("adminID", user.user_id);
        localStorage.setItem("adminName", `${user.first_name} ${user.last_name}`);
        localStorage.setItem("adminRole", role.role_name);

        alert(`Welcome ${user.first_name}!`);

        // Redirect
        window.location.href = "admin-dashboard.html";

    } catch (err) {

        console.error(err);
        alert("An unexpected error occurred.");

    }

});