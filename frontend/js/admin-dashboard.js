
let editingOpportunityId = null;

const opportunityForm =
    document.getElementById("opportunityForm");

const opportunityMessage =
    document.getElementById("opportunityMessage");

const applicationMessage =
    document.getElementById("applicationMessage");


// LOAD ADMIN DASHBOARD

async function loadAdminDashboard() {
    try {
        await loadOpportunities();
        await loadApplications();
    } catch (error) {
        console.error(error);
    }
}


// LOAD OPPORTUNITIES

async function loadOpportunities() {
    const opportunities =
    await apiRequest("/api/admin/opportunities");

    document.getElementById("totalOpportunities")
        .textContent = opportunities.length;

    const table =
        document.getElementById("opportunitiesTable");

    table.innerHTML = "";

    if (opportunities.length === 0) {
        table.innerHTML =
            "<tr><td colspan='5'>No opportunities found.</td></tr>";
        return;
    }

    opportunities.forEach(opportunity => {
        const row = document.createElement("tr");

        const values = [
            opportunity.id,
            opportunity.title,
            opportunity.company,
            opportunity.type
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "action-btn";
        editButton.addEventListener("click", () => {
            editOpportunity(opportunity);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "action-btn delete-btn";
        deleteButton.addEventListener("click", () => {
            deleteOpportunity(opportunity.id);
        });

        actions.append(editButton, deleteButton);
        row.appendChild(actions);

        table.appendChild(row);
    });
}


// ADD OR UPDATE OPPORTUNITY

opportunityForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const opportunity = {
        title: document.getElementById("title").value.trim(),
        company: document.getElementById("company").value.trim(),
        location: document.getElementById("location").value.trim(),
        type: document.getElementById("type").value,
        description: document.getElementById("description").value.trim(),
        eligibility: document.getElementById("eligibility").value.trim(),
        deadline: document.getElementById("deadline").value
    };

    try {
        if (editingOpportunityId === null) {
            await apiRequest(
                "/api/admin/opportunities",
                "POST",
                opportunity
            );

            opportunityMessage.textContent =
                "Opportunity added successfully!";
        } else {
            await apiRequest(
                "/api/admin/opportunities/" + editingOpportunityId,
                "PUT",
                opportunity
            );

            opportunityMessage.textContent =
                "Opportunity updated successfully!";
        }

        opportunityMessage.className = "message success";

        resetOpportunityForm();

        await loadOpportunities();

    } catch (error) {
        opportunityMessage.textContent = error.message;
        opportunityMessage.className = "message error";
    }
});


// EDIT OPPORTUNITY

function editOpportunity(opportunity) {

    editingOpportunityId = opportunity.id;

    document.getElementById("title").value =
        opportunity.title || "";

    document.getElementById("company").value =
        opportunity.company || "";

    document.getElementById("location").value =
        opportunity.location || "";

    document.getElementById("type").value =
        opportunity.type || "";

    document.getElementById("description").value =
        opportunity.description || "";

    document.getElementById("eligibility").value =
        opportunity.eligibility || "";

    opportunityForm.querySelector("button[type='submit']")
        .textContent = "Update Opportunity";

    document.getElementById("cancelEditButton").hidden = false;

    opportunityForm.scrollIntoView({ behavior: "smooth" });
}


// DELETE OPPORTUNITY

async function deleteOpportunity(id) {

    if (!confirm("Are you sure you want to delete this opportunity?")) {
        return;
    }

    try {
        await apiRequest(
            "/api/admin/opportunities/" + id,
            "DELETE"
        );

        opportunityMessage.textContent =
            "Opportunity deleted successfully!";

        opportunityMessage.className = "message success";

        await loadOpportunities();

    } catch (error) {
        opportunityMessage.textContent = error.message;
        opportunityMessage.className = "message error";
    }
}


// RESET FORM

function resetOpportunityForm() {
    opportunityForm.reset();
    editingOpportunityId = null;

    opportunityForm.querySelector("button[type='submit']")
        .textContent = "Add Opportunity";

    document.getElementById("cancelEditButton").hidden = true;
}

document.getElementById("cancelEditButton")
    .addEventListener("click", resetOpportunityForm);


// LOAD APPLICATIONS

async function loadApplications() {

    const applications =
        await apiRequest("/api/admin/applications");

    document.getElementById("totalApplications")
        .textContent = applications.length;

    const pending = applications.filter(
        app => app.status === "PENDING"
    ).length;

    document.getElementById("pendingApplications")
        .textContent = pending;

    const table =
        document.getElementById("applicationsTable");

    table.innerHTML = "";

    if (applications.length === 0) {
        table.innerHTML =
            "<tr><td colspan='6'>No applications found.</td></tr>";
        return;
    }

    applications.forEach(application => {

        const row = document.createElement("tr");

        const values = [
            application.id,
            application.studentName,
            application.opportunityTitle,
            application.appliedAt
                ? new Date(application.appliedAt).toLocaleDateString()
                : "Not available"
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value || "";
            row.appendChild(cell);
        });

        // Status dropdown
        const statusCell = document.createElement("td");
        const statusSelect = document.createElement("select");

        ["PENDING", "REVIEWED", "ACCEPTED", "REJECTED"]
            .forEach(status => {

                const option = document.createElement("option");
                option.value = status;
                option.textContent = status;

                statusSelect.appendChild(option);
            });

        statusSelect.value = application.status;
        statusCell.appendChild(statusSelect);
        row.appendChild(statusCell);

        // Update button
        const actionCell = document.createElement("td");
        const updateButton = document.createElement("button");

        updateButton.textContent = "Update";
        updateButton.className = "action-btn";

        updateButton.addEventListener("click", async () => {

            try {

                await apiRequest(
                    "/api/admin/applications/" +
                    application.id + "/status",
                    "PUT",
                    {
                        status: statusSelect.value
                    }
                );

                applicationMessage.textContent =
                    "Application status updated successfully!";

                applicationMessage.className =
                    "message success";

                await loadApplications();

            } catch (error) {

                applicationMessage.textContent = error.message;
                applicationMessage.className = "message error";
            }
        });

        actionCell.appendChild(updateButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}



// LOGOUT

document.getElementById("logoutButton")
    .addEventListener("click", async () => {
        try {
            await apiRequest("/api/auth/logout", "POST");
            window.location.href = "login.html";
        } catch (error) {
            alert(error.message);
        }
    });


// START DASHBOARD

loadAdminDashboard();
