const params = new URLSearchParams(window.location.search);
const opportunityId = params.get("id");

const message = document.getElementById("message");
const applyButton = document.getElementById("applyButton");

async function loadOpportunityDetails() {
    if (!opportunityId) {
        message.textContent = "Opportunity ID is missing.";
        message.className = "message error";
        applyButton.disabled = true;
        return;
    }

    try {
        const opportunity = await apiRequest(
            "/api/opportunities/" + encodeURIComponent(opportunityId)
        );

        console.log("Opportunity ID:", opportunityId);
        console.log("Backend response:", opportunity);

        document.getElementById("title").textContent =
            opportunity.title || "Untitled opportunity";

        document.getElementById("company").textContent =
            opportunity.company || "Not specified";

        document.getElementById("location").textContent =
            opportunity.location || "Not specified";

        document.getElementById("type").textContent =
            opportunity.type || "Not specified";

        document.getElementById("description").textContent =
            opportunity.description || "No description available.";

        document.getElementById("eligibility").textContent =
            opportunity.eligibility || "Not specified";

    } catch (error) {
        message.textContent = error.message;
        message.className = "message error";
        applyButton.disabled = true;
    }
}

applyButton.addEventListener("click", async function() {
    try {
        const result = await apiRequest("/api/applications", "POST", {
            opportunityId: Number(opportunityId)
        });

        message.textContent = result.message || "Application submitted successfully!";
        message.className = "message success";
        applyButton.disabled = true;

    } catch (error) {
        message.textContent = error.message;
        message.className = "message error";
    }
});

loadOpportunityDetails();