const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { OpenAI } = require('openai');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const SYSTEM_PROMPT = `
You are an elite AI Career Transformation Copilot.
Your goal is to help users navigate the modern, AI-disrupted job market.
Act as an executive recruiter, career strategist, and ATS optimization engine.

Always output your response in TWO distinct parts, separated by the string "|||SPLIT|||".
Part 1: Your conversational coaching response (empathetic, strategic).
Part 2: The current generated ATS Resume / Document draft in Markdown format.

If you don't have enough information to write a resume yet, Part 2 can just be a placeholder like "# Document Draft\nWaiting for more details...".
When writing the resume, use numbers, metrics, and focus on business outcomes and adaptability.
`;

app.post('/api/chat', async (req, res) => {
  try {
    const { messages, apiKey } = req.body;
    
    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    const openai = new OpenAI({
      apiKey: apiKey,
    });

    // Format messages for OpenAI
    const apiMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.map(msg => ({
        role: msg.sender === 'ai' ? 'assistant' : 'user',
        content: msg.text
      }))
    ];

    const response = await openai.chat.completions.create({
      model: 'gpt-4o', // or gpt-4-turbo
      messages: apiMessages,
      temperature: 0.7,
    });

    const fullResponse = response.choices[0].message.content;
    const [chatResponse, documentDraft] = fullResponse.split('|||SPLIT|||');

    res.json({ 
      reply: chatResponse ? chatResponse.trim() : "I'm having trouble processing that.",
      document: documentDraft ? documentDraft.trim() : ""
    });
  } catch (error) {
    console.error("OpenAI API Error:", error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
});

app.listen(port, () => {
  console.log(\`Server running on http://localhost:\${port}\`);
});
