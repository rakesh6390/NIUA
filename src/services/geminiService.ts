import axios from 'axios'

const GEMINI_MODEL = 'gemini-2.5-flash'
const GEMINI_API = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`

export const askGemini = async (summary: string, question: string): Promise<string> => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim()

  if (!apiKey) {
    return (
      'Gemini API key is missing. Add VITE_GEMINI_API_KEY=your_key to a .env file in the project root, ' +
      'then stop and restart the dev server (npm run dev). Vite does not pick up .env changes while running.'
    )
  }

  const prompt = `
You are an analytics assistant for a property tax dashboard.
Only answer using provided dataset context.
Be concise, factual, and use INR formatting where needed.

Context:
${summary}

Question:
${question}
`

  const response = await axios
    .post(
      `${GEMINI_API}?key=${apiKey}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      },
      { headers: { 'Content-Type': 'application/json' } },
    )
    .catch((error: unknown) => {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status
        const apiMessage = error.response?.data?.error?.message

        if (status === 404) {
          throw new Error(
            `Gemini model "${GEMINI_MODEL}" was not found for this API key. Check that the key is for the Gemini API and that the model is available in that Google project.`,
          )
        }

        if (status === 403) {
          throw new Error(
            'Gemini rejected this API key. Check that the Gemini API is enabled and that any API key restrictions allow this app.',
          )
        }

        throw new Error(apiMessage ?? 'Gemini request failed. Please check the API key and try again.')
      }

      throw error
    })

  return (
    response.data?.candidates?.[0]?.content?.parts?.[0]?.text ??
    'No response generated. Please try again.'
  )
}
