const { OpenAIApi, Configuration } = require('openai');
require('dotenv').config();

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY
});

const openai = new OpenAIApi(configuration);

/**
 * Generate AI hint for a question based on student answer
 */
async function generateAIHint(questionText, studentAnswer) {
  const prompt = `
    You are a helpful tutor. Given the question: "${questionText}" 
    and the student's answer: "${studentAnswer}", 
    provide a short hint to guide the student toward the correct answer without giving it away.
  `;

  const response = await openai.createCompletion({
    model: 'text-davinci-003',
    prompt,
    max_tokens: 60,
    temperature: 0.7
  });

  return response.data.choices[0].text.trim();
}

/**
 * Generate AI full explanation for a descriptive question
 */
async function generateAIExplanation(questionText) {
  const prompt = `
    You are a subject expert tutor. Explain the following question in detail:
    "${questionText}"
    Provide a clear, step-by-step explanation suitable for a 2nd-year student preparing for NEET, JEE, or CET.
  `;

  const response = await openai.createCompletion({
    model: 'text-davinci-003',
    prompt,
    max_tokens: 300,
    temperature: 0.7
  });

  return response.data.choices[0].text.trim();
}

module.exports = { generateAIHint, generateAIExplanation };
