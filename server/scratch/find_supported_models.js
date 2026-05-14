require('dotenv').config();

async function findModels() {
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
        const data = await response.json();
        
        const validModels = data.models
            .filter(m => m.supportedGenerationMethods.includes('generateContent'))
            .map(m => m.name.replace('models/', ''));
            
        console.log("Supported Models for generateContent:");
        console.log(validModels);
    } catch (err) {
        console.error(`Error: ${err.message}`);
    }
}

findModels();
