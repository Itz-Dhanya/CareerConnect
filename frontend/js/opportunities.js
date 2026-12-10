
async function loadOpportunities() {
    const list = document.getElementById("opportunityList");
    const message = document.getElementById("message");

    try {
        const opportunities = await apiRequest("/api/opportunities");

        list.replaceChildren();
        message.textContent = "";

        if (!Array.isArray(opportunities) || opportunities.length === 0) {
            list.textContent = "No opportunities are available right now.";
            return;
        }

        opportunities.forEach(function(opportunity) {

            const card = document.createElement("div");
            card.className = "card";

            // Opportunity title
            const title = document.createElement("h3");
            title.textContent =
                opportunity.title || "Untitled opportunity";

            // Company
            const company = document.createElement("p");
            company.textContent =
                "Company: " + (opportunity.company || "Not specified");

            // Location
            const location = document.createElement("p");
            location.textContent =
                "Location: " + (opportunity.location || "Not specified");

            // Type
            const type = document.createElement("p");
            type.textContent =
                "Type: " + (opportunity.type || "Not specified");

            // Application deadline
            const deadline = document.createElement("p");
            deadline.textContent =
                "Application Deadline: " +
                (opportunity.deadline || "Not specified");

            // Opportunity status
            const status = document.createElement("p");

            const isClosed = opportunity.closed === true;

            status.textContent =
                "Status: " + (isClosed ? "Closed" : "Open");

            status.className =
                isClosed ? "closed-status" : "open-status";

            // View details button
            const link = document.createElement("a");

            link.className = "btn";

            link.href =
                "/careerconnect/frontend/opportunity-details.html?id=" +
                encodeURIComponent(opportunity.id);

            link.textContent = "View Details";

            // Add all elements to card
            card.append(
                title,
                company,
                location,
                type,
                deadline,
                status,
                link
            );

            list.appendChild(card);
        });

    } catch (error) {
        message.textContent = error.message;
        message.className = "message error";

        list.textContent = "Unable to load opportunities.";

        console.error("Error loading opportunities:", error);
    }
}

loadOpportunities();
