import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactPayload {
  name?: string;
  email?: string;
  organization?: string;
  subject?: string;
  message?: string;
}

interface StoredInquiry {
  referenceId: string;
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function saveInquiry(inquiry: StoredInquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.unshift(inquiry);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body || {}) as ContactPayload;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const organization = typeof body.organization === 'string' ? body.organization.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ error: 'Please provide your full name (at least 2 characters).' });
      return;
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    if (message.length < 10 || message.length > 3000) {
      res.status(400).json({ error: 'Please enter a message of at least 10 characters.' });
      return;
    }

    const submittedAt = new Date().toISOString();
    const referenceId = `INQ-${Date.now().toString(36).toUpperCase()}`;

    const inquiry: StoredInquiry = {
      referenceId,
      name,
      email,
      organization: organization.slice(0, 160),
      subject: subject.slice(0, 180) || 'Career & HR Inquiry',
      message,
      submittedAt,
    };

    try {
      await saveInquiry(inquiry);
      res.status(201).json({
        ok: true,
        referenceId,
        submittedAt,
        message: 'Thank you for your message. Your inquiry has been recorded for Rokeya Akter Tripti.',
      });
    } catch (err) {
      console.error('Failed to persist contact inquiry:', err);
      res.status(500).json({
        error: 'Unable to submit your message right now. Please reach out directly via email or WhatsApp.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
