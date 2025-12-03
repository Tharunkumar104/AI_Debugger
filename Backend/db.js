require("dotenv").config();
const axios = require("axios");

async function analyzeWithAI(log) {
    const prompt = `
Analyze this ERROR LOG and provide:
1. Issue Type
2. Root Cause
3. Suggested Fix
4. Severity (Low/Medium/High)

LOG:
${log}
`;

    const response = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
        },
        {
            headers: {
                Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
            },
        }
    );

    return response.data.choices[0].message.content;
}

module.exports = { analyzeWithAI };
