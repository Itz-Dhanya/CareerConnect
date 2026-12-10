async function loadApplications() {
    const list = document.getElementById("applicationList");
    const message = document.getElementById("message");

    try {
        const applications = await apiRequest("/api/applications/my");

        list.replaceChildren();

        if (!Array.isArray(applications) || applications.length === 0) {
            list.textContent = "You have not applied for any opportunities yet.";
            return;
        }

        applications.forEach(function(application) {
            const card = document.createElement("div");
            card.className = "card";

            const title = document.createElement("h3");
            title.textContent =
                application.opportunity?.title || "Opportunity";

            const status = document.createElement("p");
            status.textContent = "Status: " + (application.status || "PENDING");

            const date = document.createElement("p");
            date.textContent = "Applied on: " +
                (application.appliedAt
                    ? new Date(application.appliedAt).toLocaleDateString()
                    : "Not available");

            card.append(title, status, date);
            list.appendChild(card);
        });

    } catch (error) {
        message.textContent = error.message;
        message.className = "message error";
        list.textContent = "Unable to load your applications. Please log in first.";
    }
}

loadApplications();

document.getElementById("logoutButton")
    .addEventListener("click", async () => {

        try {
            await apiRequest("/api/auth/logout", "POST");

            window.location.href = "login.html";

        } catch (error) {
            alert("Logout failed: " + error.message);
        }
    });
    async function loadUserProfile() {
    try {
        const user = await apiRequest("/api/auth/me");

        document.getElementById("profileName").textContent =
            user.name || "Not available";

        document.getElementById("profileEmail").textContent =
            user.email || "Not available";

        document.getElementById("profileRole").textContent =
            user.role || "STUDENT";

    } catch (error) {
        console.error("Unable to load profile:", error);

        document.getElementById("profileName").textContent =
            "Unable to load";

        document.getElementById("profileEmail").textContent =
            "Unable to load";

        document.getElementById("profileRole").textContent =
            "Unable to load";
    }
}

loadUserProfile();