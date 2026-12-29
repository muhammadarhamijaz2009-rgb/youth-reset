import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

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

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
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
    return 'Please check the Gemini API key in Settings > Secrets and try again.';
  }
  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(rawMessage)) {
    return 'The AI assistant is temporarily busy or has reached its quota. Please try again in a moment.';
  }
  if (status === 404 || /NOT_FOUND/i.test(rawMessage)) {
    return 'The configured AI model is currently unavailable. Please try again later.';
  }
  return 'Could not get an answer right now. Please try again in a moment.';
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const askRateMap = new Map<string, { count: number; resetAt: number }>();

function checkAskRateLimit(ip: string): boolean {
  const now = Date.now();
  if (askRateMap.size > 500) {
    for (const [key, entry] of askRateMap) {
      if (entry.resetAt <= now) {
        askRateMap.delete(key);
      }
    }
  }
  const current = askRateMap.get(ip);
  if (!current || current.resetAt <= now) {
    askRateMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  current.count += 1;
  return true;
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use((_req: Request, res: Response, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/ask', async (req: Request, res: Response) => {
    const clientIp =
      (typeof req.headers['x-forwarded-for'] === 'string'
        ? req.headers['x-forwarded-for'].split(',')[0]?.trim()
        : undefined) ||
      req.socket.remoteAddress ||
      'unknown';

    if (!checkAskRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many questions sent in a short time. Please wait a minute and try again.',
      });
      return;
    }

    const body = req.body as { question?: unknown; history?: unknown } | undefined;
    const question = typeof body?.question === 'string' ? body.question.trim() : '';

    if (!question) {
      res.status(400).json({ error: 'Please type a question before sending.' });
      return;
    }

    if (question.length > 1000) {
      res.status(400).json({ error: 'Please keep your question under 1,000 characters.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'The AI assistant is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const history = sanitizeHistory(body?.history);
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

        res.json({ answer });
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
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API endpoint not found.' });
        return;
      }
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`YOUTH RESET server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
