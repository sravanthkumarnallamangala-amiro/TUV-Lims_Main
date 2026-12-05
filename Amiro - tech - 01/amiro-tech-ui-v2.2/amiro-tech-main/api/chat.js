import process from 'node:process'
import { buildSystemPrompt } from '../src/data/company-knowledge.js'

// AI chat endpoint for the website assistant.
// Enable with env vars: ANTHROPIC_API_KEY (required), CHAT_MODEL (optional), and VITE_CHAT_AI=true for the frontend.
// Configure a platform rate-limit rule for /api/chat before enabling publicly.
const origins = ['https://www.amirotechsolutions.com', 'https://amirotechsolutions.com']
const MAX_MESSAGES = 12
const MAX_CHARS = 1000

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false })
  }
  const allowed = [...origins, ...(process.env.CHAT_EXTRA_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean)]
  if (!allowed.includes(req.headers.origin)) return res.status(403).json({ ok: false })
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).json({ ok: false })
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ ok: false })

  let data
  try { data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body } catch { return res.status(400).json({ ok: false }) }
  const messages = Array.isArray(data?.messages) ? data.messages.slice(-MAX_MESSAGES) : null
  if (!messages?.length) return res.status(400).json({ ok: false })
  for (const m of messages) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant') || typeof m.content !== 'string' || !m.content.trim() || m.content.length > MAX_CHARS) {
      return res.status(400).json({ ok: false })
    }
  }
  // Conversation must start with a user turn.
  while (messages.length && messages[0].role !== 'user') messages.shift()
  if (!messages.length || messages.at(-1).role !== 'user') return res.status(400).json({ ok: false })

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.CHAT_MODEL || 'claude-haiku-5-5',
        max_tokens: 500,
        system: buildSystemPrompt(),
        messages: messages.map(({ role, content }) => ({ role, content: content.trim() })),
      }),
      signal: AbortSignal.timeout(20000),
    })
    const result = await response.json()
    const reply = Array.isArray(result?.content) ? result.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim() : ''
    if (!response.ok || !reply) return res.status(502).json({ ok: false })
    return res.status(200).json({ ok: true, reply })
  } catch {
    return res.status(502).json({ ok: false })
  }
}
