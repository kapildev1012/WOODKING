import 'dotenv/config';

console.log("API Key length:", process.env.OPENAI_API_KEY?.length);
const response = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
  },
  body: JSON.stringify({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: "Hello" }]
  })
});
console.log("Status:", response.status);
console.log("Body:", await response.text());
