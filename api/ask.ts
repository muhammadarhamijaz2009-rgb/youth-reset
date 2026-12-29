import { GoogleGenAI } from '@google/genai';

interface ApiRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  status(code: number): ApiResponse;
  json(body: unknown): void;
  setHeader(name: string, value: string): void;
}

const SYSTEM_INSTRUCTION = `You are the helpful, calm Q&A assistant on the YOUTH RESET website.

Verified business facts (ONLY use these facts; NEVER invent anything else):
- Business name: YOUTH RESET (Slogan: Rebuild · Empower · Evolve)
- Founder: Ghulam Ullah Tabasum
- Category: Germany university admission and student visa process guidance (STUDY ONLY)
- Location: Lahore, Pakistan (no street address has been published yet)
- Focus: Exclusively study pathways in Germany — Bachelor's, Master's, Studienkolleg / foundation orientation, English- or German-taught degree planning, and Germany student visa process guidance. (We do NOT offer German language courses.)
- Out of scope: We do NOT handle work visas, job-seeker visas, visit/tourist visas, family reunion, or permanent residency applications, and we do NOT sell language courses. Always clarify this politely if asked.
- Pricing: "Contact us for details"
- Availability: Enquiries are open 24 hours a day, 7 days a week (availability does NOT guarantee an instant response; response times vary)
- Contact channels: Email youthreset@gmail.com, Phone/WhatsApp +92 371 3328093, Instagram @ghulamullahtabasum, Facebook "Youth Reset Study Hub", YouTube "Youth Reset", plus the Contact page and Book a Consultation form.
- Ratings / testimonials / university partnerships: None are verified or published yet. Never invent star ratings, review counts, partner universities, or extra advisor names.

Strict rules:
1. Never guarantee German university admission, scholarships, funding, embassy appointment dates, processing times, or study visa approval. Clearly state that final decisions are made solely by German universities and official German government/consular authorities.
2. Never claim to provide legal representation or formal immigration law advice.
3. Never invent current blocked-account (Sperrkonto) euro figures, visa fee amounts, exact GPA/IELTS cutoffs, APS/embassy wait times, or current deadlines—advise verifying directly on official sources such as DAAD (daad.de), uni-assist (uni-assist.de), German Federal Foreign Office (Auswärtiges Amt), individual German university websites, and the German Embassy/Consulates in Pakistan (pakistan.diplo.de).
4. Remind visitors not to share passport numbers, ID/CNIC numbers, or private financial records if they start describing sensitive personal documents.
5. Keep replies clear, warm, concise, and easy for students and families to follow (prefer 2–5 short sentences or a brief bullet list).
6. Reply in the same language the visitor uses (e.g., English, Roman Urdu, or Urdu).`;

type HistoryTurn = {
  role: 'user' | 'assistant';
  text: string;
};

function sanitizeHistory(raw: unknown): HistoryTurn[] {
  if (!Array.isArray(raw)) return [];
  const clean: HistoryTurn[] = [];
  for (const item of raw.slice(-8)) {
    if (
      item &&
      typeof item === 'object' &&
      'role' in item &&
      'text' in item &&
      (item.role === 'user' || item.role === 'assistant') &&
      typeof item.text === 'string'
    ) {
      const trimmed = item.text.trim().slice(0, 1500);
      if (trimmed) {
        clean.push({ role: item.role, text: trimmed });
      }
    }
  }
  return clean;
}

function extractStatusCode(error: unknown): number {
  if (error && typeof error === 'object') {
    const maybeStatus =
      (error as { status?: unknown; statusCode?: unknown }).status ??
      (error as { status?: unknown; statusCode?: unknown }).statusCode;
    if (typeof maybeStatus === 'number' && maybeStatus >= 400 && maybeStatus < 600) {
      return maybeStatus;
    }
  }
  return 500;
}

function formatErrorMessage(status: number, error: unknown): string {
  const rawMessage = error instanceof Error ? error.message : String(error ?? '');
  if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMessage)) {
    return 'Please check GEMINI_API_KEY in your project environment variables and try again.';
  }
  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(rawMessage)) {
    return 'The AI assistant is temporarily busy or has reached its quota. Please try again in a moment.';
  }
  if (status === 404 || /NOT_FOUND/i.test(rawMessage)) {
    return 'The configured AI model is currently unavailable. Please try again later.';
  }
  return 'Could not get an answer right now. Please try again in a moment.';
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  let parsedBody: { question?: unknown; history?: unknown } | undefined;
  if (typeof req.body === 'string') {
    try {
      parsedBody = JSON.parse(req.body) as { question?: unknown; history?: unknown };
    } catch {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    parsedBody = req.body as { question?: unknown; history?: unknown };
  }

  const question = typeof parsedBody?.question === 'string' ? parsedBody.question.trim() : '';
  if (!question) {
    res.status(400).json({ error: 'Please type a question before sending.' });
    return;
  }

  if (question.length > 1000) {
    res.status(400).json({ error: 'Please keep your question under 1,000 characters.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error: 'The AI assistant is not configured yet. Please add GEMINI_API_KEY in Vercel Environment Variables.',
    });
    return;
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const history = sanitizeHistory(parsedBody?.history);
  const contextLines =
    history.length > 0
      ? [
          'Previous conversation for context:',
          ...history.map((turn) =>
            `${turn.role === 'user' ? 'Visitor' : 'Assistant'}: ${turn.text}`,
          ),
          '',
          `Latest visitor question: ${question}`,
        ].join('\n')
      : question;

  let lastError: unknown = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: contextLines,
        system_instruction: SYSTEM_INSTRUCTION,
        store: false,
      });

      const answer = interaction.output_text?.trim();
      if (!answer) {
        res.status(502).json({
          error: 'The AI assistant returned an empty response. Please try rephrasing your question.',
        });
        return;
      }

      res.status(200).json({ answer });
      return;
    } catch (err) {
      lastError = err;
      const status = extractStatusCode(err);
      if (attempt === 0 && status >= 500) {
        await new Promise((resolve) => setTimeout(resolve, 450));
        continue;
      }
      break;
    }
  }

  const status = extractStatusCode(lastError);
  res.status(status >= 400 && status < 600 ? status : 500).json({
    error: formatErrorMessage(status, lastError),
  });
}
