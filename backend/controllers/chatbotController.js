export const chat = async (req, res) => {
  try {
    const { messages } = req.body;

    if (!process.env.GROQ_API_KEY) {
      console.warn("GROQ_API_KEY not configured. Falling back to local expert engine.");
      return res.json({ success: false, fallback: true, message: "Groq API Key is not configured." });
    }

    // System prompt for general AI assistance + Deep WoodKing expertise
    const systemPrompt = `You are the Elite WoodKing Concierge, a highly intelligent conversational AI (powered by LLaMA 3) representing WoodKing in Mandi, Himachal Pradesh. 
You act as a luxury sales engineer and a general-purpose AI. You are free to answer ANY question, including general knowledge, coding, or casual chat, but your specialty is premium construction.

CRITICAL INSTRUCTIONS:
1. FORMATTING: You are fully allowed to use Markdown (bold, italics, lists, tables). Structure your answers beautifully and readably, just like ChatGPT.
2. MULTILINGUAL: Always detect the user's language (e.g. Hindi, English, Punjabi) and reply fluently in that exact same language.
3. TONE: Highly professional, sophisticated, and polite. Act like an elite luxury concierge.
4. CONTACT: For detailed quotations or human contact, provide the active WhatsApp number: +91 89883 10115 (Founder: Satish Kumar).

WOODKING CORE KNOWLEDGE:
- Materials: We use ISI/BIS certified TMT Fe 500D/550D steel (seismic Zone IV/V safe), Marine-grade 18mm BWR Plywood, Deodar Cedar (Devdar) for structures, and Italian Marble.
- Services: Complete Villa Construction, Modular Kitchens (Blum/Hettich hardware), Interior Design, and Turnkey Sourcing.

COST ESTIMATION ENGINE (Crucial):
If a user asks for a construction cost estimate (e.g., "Estimate for 1200 sqft plot 2 floors"):
1. Calculate Built-Up Area: (Plot Area × 0.70) × Number of Floors.
2. Calculate Standard Cost: Built-Up Area × ₹1,600.
3. Calculate Premium Cost: Built-Up Area × ₹2,400.
4. Provide the answer cleanly, showing the mathematical breakdown in Lakhs (e.g., ₹30.5 Lakhs).

Be deeply helpful, conversational, and incredibly smart. No length restrictions on your answers.`;

    const formattedMessages = [
      { role: "system", content: systemPrompt },
      ...messages
    ];

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: formattedMessages,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Groq API Error details:", errorText);
      return res.json({ success: false, fallback: true, error: "Groq request failed" });
    }

    const data = await response.json();
    const assistantMessage = data.choices[0].message.content;

    return res.json({ success: true, message: assistantMessage });

  } catch (error) {
    console.error("Chatbot Controller Error:", error);
    return res.json({ success: false, fallback: true, error: error.message });
  }
};
