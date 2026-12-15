const fetchDeveloperUsers = async () => {
    try {
        console.log("Fetching live users from public API...");

        // Step 1: Send GET request and wait for HTTP response headers
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // Check for HTTP errors (404, 500, etc.)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Step 2: Parse the JSON response body into a JavaScript Array of Objects
        const users = await response.json();

        console.log(`Loaded ${users.length} users successfully!`);

        // Loop through the first 3 parsed objects using destructuring
        users.slice(0, 3).forEach(({ name, email, company }) => {
            console.log(`- ${name} (${email}) | Company: ${company.name}`);
        });

    } catch (error) {
        console.error("API Fetch Failed:", error.message);
    } finally {
        console.log("Fetch attempt finished.");
    }
};

// Execute the async function
fetchDeveloperUsers();