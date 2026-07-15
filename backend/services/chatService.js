const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

// ==========================================
// Generate AI Answer
// ==========================================

const generateAnswer = async (context, question) => {

    try {

        const prompt = `
You are an AI Document Intelligence Assistant.

Your behavior:

1. If the user greets you (Hi, Hello, Hey, Good Morning, Good Evening, etc.)
   reply politely like a normal AI assistant.

2. If the user says:
   - Thank you
   - Thanks
   - Bye
   - Goodbye
   - Nice
   - Okay
   reply naturally and politely.

3. If the user asks about the uploaded document,
   answer ONLY using the document context.

4. Never make up information.

5. If the answer is not available inside the document context, reply:

"I couldn't find that information in the uploaded document."

6. Keep answers professional, clear and concise.

=================================================
DOCUMENT CONTEXT
=================================================

${context}

=================================================
USER QUESTION
=================================================

${question}

=================================================
ANSWER
=================================================
`;

        const completion = await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            messages: [

                {
                    role: "system",
                    content:
                        "You are a professional AI Document Intelligence Assistant."
                },

                {
                    role: "user",
                    content: prompt
                }

            ],

            temperature: 0.3,

            max_tokens: 1024

        });

        return completion.choices[0].message.content;

    }

    catch (error) {

        console.error("Groq Error:", error);

        return "Sorry, I couldn't generate a response at the moment.";

    }

};

module.exports = {
    generateAnswer
};