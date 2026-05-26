import 'dotenv/config';

console.log("GROQ API Key length:", process.env.GROQ_API_KEY?.length);
const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
  },
  body: JSON.stringify({
    model: "llama-3.1-8b-instant",
    messages: [{ role: "user", content: "Hello" }]
  })
});
console.log("Status:", response.status);
console.log("Body:", await response.text());
