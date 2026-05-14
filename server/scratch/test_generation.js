require('dotenv').config({ path: '../.env' });
const { generateQuiz } = require('../utils/aiService');

async function test() {
    try {
        console.log("Testing generation...");
        const result = await generateQuiz("Generate a quiz about world war 2 with 5 questions.", { allowFallback: false });
        console.log("Success:", JSON.stringify(result, null, 2));
    } catch (e) {
        console.error("Error:", e);
    }
}
test();
