// To run this code you need to install the following dependencies:
// npm install @google/genai mime
// npm install -D @types/node

import { GoogleGenAI } from '@google/genai';

async function main(prompt) {
  const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;

  if (!apiKey) {
    console.error(
      'VITE_GOOGLE_API_KEY is not defined. Add it to a .env file and restart Vite.'
    );
    return null;
  }

  const ai = new GoogleGenAI({
    apiKey,
  });

  const tools = [
    {
      googleSearch: {},
    },
  ];

  const config = {
    tools,
  };

  const model = 'gemini-2.5-flash';

  const contents = [
    {
      role: 'user',
      parts: [
        {
          text: prompt,
        },
      ],
    },
  ];

  try {
    const response = await ai.models.generateContentStream({
      model,
      config,
      contents,
    });

    let answer = '';

    for await (const chunk of response) {
      if (chunk.text) {
        answer += chunk.text;
      }
    }

    return answer;
  } catch (error) {
    console.error('Gemini API Error:', error);
    return null;
  }
  return response.text();
}

export default main;