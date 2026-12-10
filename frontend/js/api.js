const API_BASE_URL = "http://127.0.0.1:8080";

async function apiRequest(endpoint, method = "GET", data = null) {

    const options = {
        method: method,
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(API_BASE_URL + endpoint, options);

    const responseText = await response.text();

    const result = responseText
        ? JSON.parse(responseText)
        : null;

    if (!response.ok) {
        throw new Error(
            result?.message || result?.error || "Request failed"
        );
    }

    return result;
}