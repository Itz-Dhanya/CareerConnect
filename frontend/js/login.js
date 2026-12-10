document.getElementById("loginForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    try {
        const result = await apiRequest("/api/auth/login", "POST", {
            email: email,
            password: password
        });

        message.textContent = result.message || "Login successful!";
        message.className = "message success";

        const response = await apiRequest(
            "/api/auth/login",
            "POST",
            {
                email: email,
                password: password
            }
        );

// Check the logged-in user's role
        const user = await apiRequest("/api/auth/me");

        if (user.role === "ADMIN") {
            window.location.href = "admin-dashboard.html";
        } else {
            window.location.href = "dashboard.html";
        }

    } catch (error) {
        message.textContent = error.message;
        message.className = "message error";
    }
});