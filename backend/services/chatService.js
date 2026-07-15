const axios = require("axios");

const generateAnswer = async (context, question) => {

    const prompt = `
You are a helpful AI assistant.

Answer ONLY using the information provided below.

Context:

${context}

Question:

${question}

Answer:
`;

    try {

        const response = await axios.post(
            "http://localhost:11434/api/generate",
            {
                model: "llama3.2",
                prompt: prompt,
                stream: false
            }
        );

        return response.data.response;

    } catch (error) {

        console.log(error.message);
        return "Unable to generate answer.";

    }

};

module.exports = {
    generateAnswer
};