const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function listModels() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    try {
        // Unfortunately, the SDK doesn't have a direct listModels, but we can try to find out
        // Actually, let's just try 'gemini-1.5-flash-latest' and 'gemini-pro'
        const models = ['gemini-1.5-flash-latest', 'gemini-1.0-pro', 'gemini-2.0-flash-exp'];
        for (const modelName of models) {
             try {
                console.log(`Testing model: ${modelName}`);
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Say hello");
                const response = await result.response;
                console.log(`Success with ${modelName}: ${response.text()}`);
            } catch (err) {
                console.error(`Error with ${modelName}: ${err.message}`);
            }
        }
    } catch (err) {
        console.error(`General Error: ${err.message}`);
    }
}

listModels();
