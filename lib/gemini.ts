import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

export interface ParsedQuestion {
  questionNumber: number
  text: string
  options: string[]
  correctAnswer: string
  explanation?: string
}

export async function parsePDFWithGemini(
  base64Content: string,
  mimeType: "application/pdf" | "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
): Promise<ParsedQuestion[]> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" })

    const prompt = `You are an expert at parsing exam question papers. 
    
Analyze this exam paper and extract all questions in JSON format.

For each question, provide:
- questionNumber: Sequential number (1, 2, 3, etc.)
- text: The question text (remove numbering)
- options: Array of exactly 4 or 5 options (as strings, e.g., ["Option A", "Option B", etc.])
- correctAnswer: The correct option text (must match one from options array exactly)
- explanation: Brief explanation (optional)

Return ONLY a valid JSON array. Example format:
[
  {
    "questionNumber": 1,
    "text": "What is the capital of France?",
    "options": ["Paris", "London", "Berlin", "Madrid"],
    "correctAnswer": "Paris",
    "explanation": "Paris is the capital of France"
  }
]

Extract all questions from the document and return as a JSON array.`

    const response = await model.generateContent([
      {
        inlineData: {
          data: base64Content,
          mimeType: mimeType,
        },
      },
      { text: prompt },
    ])

    const responseText = response.response.text()

    // Extract JSON from response (handle cases where it's wrapped in markdown)
    const jsonMatch = responseText.match(/\[[\s\S]*\]/)
    if (!jsonMatch) {
      throw new Error("No valid JSON array found in response")
    }

    const questions = JSON.parse(jsonMatch[0]) as ParsedQuestion[]

    // Validate questions
    return questions.filter((q) => {
      return (
        q.questionNumber &&
        q.text &&
        Array.isArray(q.options) &&
        q.options.length >= 4 &&
        q.correctAnswer &&
        q.options.includes(q.correctAnswer)
      )
    })
  } catch (error) {
    console.error("[v0] Gemini parsing error:", error)
    throw error
  }
}
