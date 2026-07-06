

// ======================================
// Student Signup
// ======================================

// Form
const signupForm = document.getElementById("signupForm");

// Inputs
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const studentNumberInput = document.getElementById("studentNumber");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");


// ======================================
// Generate Student Email Automatically
// ======================================

studentNumberInput.addEventListener("input", () => {

    const studentNumber = studentNumberInput.value.trim();

    if (studentNumber === "") {

        emailInput.value = "";

    } else {

        emailInput.value = `${studentNumber}@mywsu.ac.za`;

    }

});


// ======================================
// Signup
// ======================================

signupForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const studentNumber = studentNumberInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const phone = phoneInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;


    // ===========================
    // Validation
    // ===========================

    if (
        firstName === "" ||
        lastName === "" ||
        studentNumber === "" ||
        phone === "" ||
        password === "" ||
        confirmPassword === ""
    ) {

        alert("Please complete all fields.");

        return;

    }


    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return;

    }

    if (password.length < 6) {

        alert("Password must be at least 6 characters.");

        return;

    }


    try {

        // ======================================
        // Check Email
        // ======================================

        const { data: existingEmail } = await db
            .from("users")
            .select("user_id")
            .eq("email", email)
            .maybeSingle();

        if (existingEmail) {

            alert("An account with this email already exists.");

            return;

        }


        // ======================================
        // Check Student Number
        // ======================================

        const { data: existingStudent } = await db
            .from("students")
            .select("student_id")
            .eq("student_number", studentNumber)
            .maybeSingle();

        if (existingStudent) {

            alert("Student number already exists.");

            return;

        }


        // ======================================
        // Get Student Role
        // ======================================

        const { data: role, error: roleError } = await db
            .from("roles")
            .select("role_id")
            .eq("role_name", "Student")
            .single();

        if (roleError) throw roleError;


        // ======================================
        // Insert User
        // ======================================

        const { data: user, error: userError } = await db
            .from("users")
            .insert([
                {
                    role_id: role.role_id,
                    first_name: firstName,
                    last_name: lastName,
                    email: email,
                    phone_number: phone,
                    password: password
                }
            ])
            .select()
            .single();

        if (userError) throw userError;


        // ======================================
        // Insert Student
        // ======================================

        const { error: studentError } = await db
            .from("students")
            .insert([
                {
                    user_id: user.user_id,
                    student_number: studentNumber
                }
            ]);

        if (studentError) throw studentError;


        // ======================================
        // Success
        // ======================================

        alert("Account created successfully!");

        signupForm.reset();

        emailInput.value = "";

        window.location.href = "student-login.html";

    }

    catch (error) {

        console.error(error);

        alert("Error: " + error.message);

    }

});