// --- PASTE YOUR GOOGLE AI API KEY HERE ---
const API_KEY = 'YOUR_GOOGLE_AI_API_KEY'; 
// -----------------------------------------

const form = document.getElementById('profile-form');
const loadingDiv = document.getElementById('loading');
const resultsContainer = document.getElementById('results-container');
const resultsDiv = document.getElementById('results');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const subjects = document.getElementById('subjects').value;
    const hobbies = document.getElementById('hobbies').value;

    if (!subjects || !hobbies) {
        alert("Please fill out both fields.");
        return;
    }

    // Show loading spinner and hide previous results
    loadingDiv.classList.remove('hidden');
    resultsContainer.classList.add('hidden');

    // Construct the prompt for the AI
    const prompt = `
    You are 'CareerZenith AI', an expert career advisor for students in India. Your tone is encouraging, modern, and insightful. 
    A student from a town like Shrirampur, Maharashtra, has provided their profile. 
    Based on this, recommend ONE unique and suitable career path.

    Your response must include:
    1.  **Career Path:** The name of the career.
    2.  **Why it's a Match:** A personalized paragraph explaining why it fits their specific subjects and hobbies.
    3.  **First Steps:** Three concrete, actionable first steps they can take to explore this career.

    STUDENT'S PROFILE:
    - Favorite Subjects/Topics: "${subjects}"
    - Hobbies and Interests: "${hobbies}"

    Provide the response in a clear, well-formatted manner.
    `;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        const aiResponse = data.candidates[0].content.parts[0].text;
        
        // Display the results
        resultsDiv.textContent = aiResponse;
        resultsContainer.classList.remove('hidden');

    } catch (error) {
        console.error("Error:", error);
        resultsDiv.textContent = "Sorry, something went wrong. Please check your API key and try again.\n\n" + error.message;
        resultsContainer.classList.remove('hidden');
    } finally {
        // Hide loading spinner
        loadingDiv.classList.add('hidden');
    }
});