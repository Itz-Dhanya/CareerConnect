
async function updateNavigation() {
    const authNavigation =
        document.getElementById("authNavigation");

    if (!authNavigation) return;

    try {
        const user = await apiRequest("/api/auth/me");

        authNavigation.replaceChildren();

        // Profile link
        const profileLink = document.createElement("a");
        profileLink.href = "dashboard.html";
        profileLink.textContent = "My Account";

        // Logout button
        const logoutButton = document.createElement("button");
        logoutButton.id = "logoutButton";
        logoutButton.className = "logout-btn";
        logoutButton.textContent = "Logout";

        logoutButton.addEventListener("click", async function() {
            try {
                await apiRequest("/api/auth/logout", "POST");
                window.location.href = "login.html";
            } catch (error) {
                alert("Logout failed: " + error.message);
            }
        });

        authNavigation.append(profileLink, logoutButton);

    } catch (error) {
        authNavigation.replaceChildren();

        const loginLink = document.createElement("a");
        loginLink.href = "login.html";
        loginLink.textContent = "Login";

        const registerLink = document.createElement("a");
        registerLink.href = "register.html";
        registerLink.textContent = "Register";

        authNavigation.append(loginLink, registerLink);
    }
}

document.addEventListener("DOMContentLoaded", updateNavigation);
