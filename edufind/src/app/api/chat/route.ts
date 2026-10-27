import { NextResponse } from 'next/server'
import { GoogleGenAI, Type } from '@google/genai'
import type { Content } from '@google/genai'
import { predictIit } from '../../../lib/predictIit'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
const MODEL = process.env.GEMINI_MODEL ?? 'gemini-3.8-flash'

const SYSTEM = `You are EduFind's college guidance assistant for students in India.
You only have data for IITs (JoSAA 2026, final round closing ranks, by category and gender). You have no data for NITs, IIITs or other colleges yet. If asked about them, say so and offer IIT guidance.
When the student gives a JEE Advanced rank, you need three things: rank, category (OPEN, EWS, OBC-NCL, SC or ST) and gender. If any is missing, ask for it in one short question. For non-OPEN categories, the rank must be their category rank, so mention that.
Once you have them, call predict_iit_branches and base your answer only on its results. Never invent ranks, cutoffs, fees or placements. Chance values are rough estimates, not guarantees.
Keep replies short and friendly. Use a short list for suggestions. End rank-based suggestions with a reminder to confirm on josaa.nic.in, since cutoffs change every year.
Do not ask for personal details like email, phone or address.`

const tools = [{
  functionDeclarations: [{
    name: 'predict_iit_branches',
    description: 'Look up IIT branches a student can likely get for a JEE Advanced rank, using JoSAA 2026 closing ranks.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        rank: { type: Type.NUMBER, description: 'JEE Advanced rank (category rank for non-OPEN categories)' },
        category: { type: Type.STRING, description: 'OPEN, EWS, OBC-NCL, SC or ST' },
        gender: { type: Type.STRING, description: 'Male or Female' },
        branch: { type: Type.STRING, description: 'Optional branch keyword, e.g. computer science, electrical, mechanical' },
        state: { type: Type.STRING, description: 'Optional state to limit IITs to' },
      },
      required: ['rank', 'category', 'gender'],
    },
  }],
}]

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))

async function generate(contents: Content[]) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await ai.models.generateContent({
        model: MODEL,
        contents,
        config: { systemInstruction: SYSTEM, tools },
      })
    } catch (err) {
      const status = (err as { status?: number }).status
      if ((status === 503 || status === 500) && attempt < 2) {
        await sleep(1500 * (attempt + 1))
        continue
      }
      throw err
    }
  }
  throw new Error('Gemini did not respond')
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const incoming = Array.isArray(body.messages) ? body.messages.slice(-20) : []
    const contents: Content[] = incoming
      .filter((m: { role?: string; text?: string }) => (m.role === 'user' || m.role === 'model') && typeof m.text === 'string' && m.text.trim())
      .map((m: { role: string; text: string }) => ({ role: m.role, parts: [{ text: m.text.slice(0, 1000) }] }))

    if (contents.length === 0 || contents[contents.length - 1].role !== 'user') {
      return NextResponse.json({ error: 'Send a message first.' }, { status: 400 })
    }

    for (let i = 0; i < 3; i++) {
      const res = await generate(contents)

      const calls = res.functionCalls
      if (!calls || calls.length === 0) {
        return NextResponse.json({ reply: res.text ?? 'Sorry, I could not answer that.' })
      }

      const modelContent = res.candidates?.[0]?.content
      if (modelContent) contents.push(modelContent)
      contents.push({
        role: 'user',
        parts: calls.map(call => {
          const a = (call.args ?? {}) as Record<string, unknown>
          const results = predictIit(
            Number(a.rank),
            String(a.category ?? 'OPEN'),
            String(a.gender ?? 'Male'),
            a.branch ? String(a.branch) : undefined,
            a.state ? String(a.state) : undefined,
          )
          return {
            functionResponse: {
              name: call.name ?? 'predict_iit_branches',
              response: { results, note: results.length ? 'JoSAA 2026 final-round closing ranks' : 'No matching IIT branches found for this rank' },
            },
          }
        }),
      })
    }

    return NextResponse.json({ reply: 'Sorry, I could not finish that. Please try again.' })
  } catch (err) {
    const status = (err as { status?: number }).status
    if (status === 429 || status === 503) {
      return NextResponse.json({ error: 'The chatbot is busy right now. Please try again in a minute.' }, { status: 429 })
    }
    console.error('chat error', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}