
const registerForm = document.getElementById("registerForm");

const roleSelect = document.getElementById("role");

const studentFields = document.getElementById("studentFields");
const adminFields = document.getElementById("adminFields");

const message = document.getElementById("message");


// SHOW FIELDS BASED ON SELECTED ROLE

function updateRegistrationFields() {

    const role = roleSelect.value;

    studentFields.hidden = role !== "STUDENT";
    adminFields.hidden = role !== "ADMIN";

    // Student required fields
    document.getElementById("department").required =
        role === "STUDENT";

    document.getElementById("studentLocation").required =
        role === "STUDENT";

    document.getElementById("studentMobile").required =
        role === "STUDENT";

    document.getElementById("resume").required =
        role === "STUDENT";

    // Admin required fields
    document.getElementById("companyName").required =
        role === "ADMIN";

    document.getElementById("adminLocation").required =
        role === "ADMIN";

    document.getElementById("adminMobile").required =
        role === "ADMIN";

    document.getElementById("adminInvitationCode").required =
        role === "ADMIN";
}


// Listen for role changes
roleSelect.addEventListener("change", updateRegistrationFields);


// REGISTRATION FORM SUBMISSION

registerForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    message.textContent = "";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const role = roleSelect.value;

    // PASSWORD VALIDATION

    if (password !== confirmPassword) {

        message.textContent = "Passwords do not match.";
        message.className = "message error";

        return;
    }

    if (!role) {

        message.textContent = "Please select an account type.";
        message.className = "message error";

        return;
    }

    // COMMON FORM DATA

    const formData = new FormData();

    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("role", role);

    // STUDENT DETAILS

    if (role === "STUDENT") {

        const department =
            document.getElementById("department").value.trim();

        const location =
            document.getElementById("studentLocation").value.trim();

        const mobile =
            document.getElementById("studentMobile").value.trim();

        const resume =
            document.getElementById("resume").files[0];

        if (!resume) {

            message.textContent = "Please upload your resume.";
            message.className = "message error";

            return;
        }

        if (resume.type !== "application/pdf" &&
            !resume.name.toLowerCase().endsWith(".pdf")) {

            message.textContent = "Please upload a PDF resume.";
            message.className = "message error";

            return;
        }

        formData.append("department", department);
        formData.append("location", location);
        formData.append("mobile", mobile);
        formData.append("resume", resume);
    }

    // ADMIN DETAILS

    if (role === "ADMIN") {

        const companyName =
            document.getElementById("companyName").value.trim();

        const location =
            document.getElementById("adminLocation").value.trim();

        const mobile =
            document.getElementById("adminMobile").value.trim();

        const invitationCode =
            document.getElementById("adminInvitationCode").value;

        formData.append("companyName", companyName);
        formData.append("location", location);
        formData.append("mobile", mobile);
        formData.append("invitationCode", invitationCode);
    }

    // SEND REGISTRATION REQUEST

    try {

        const response = await fetch(
            "http://127.0.0.1:8080/api/users/register",
            {
                method: "POST",
                credentials: "include",
                body: formData
            }
        );

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                result.message ||
                result.error ||
                "Registration failed."
            );
        }

        message.textContent =
            result.message || "Registration successful! Please log in.";

        message.className = "message success";

        registerForm.reset();

        updateRegistrationFields();

    } catch (error) {

        message.textContent = error.message;
        message.className = "message error";

    }

});


// INITIALIZE FORM

updateRegistrationFields();
