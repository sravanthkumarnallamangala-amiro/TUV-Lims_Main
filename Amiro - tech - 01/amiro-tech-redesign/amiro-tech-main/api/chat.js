import process from 'node:process'

// Optional LLM-backed endpoint for the Amiro AI assistant.
// Enable with: VITE_CHAT_API=true (build time) and ANTHROPIC_API_KEY (server). Optional: CHAT_MODEL.
// Configure a platform rate-limit rule for /api/chat before enabling publicly.
const SYSTEM = `You are Amiro AI, the website assistant for Amiro Tech Solutions Pvt Ltd, a Bangalore-based software and AI company (office: Brigade Tech Park, Whitefield Road, Bengaluru 560066). Serve clients globally.
Services: custom software, enterprise web apps, SaaS, generative AI and RAG assistants, Voice AI agents, AI agents and agentic workflows, workflow automation, API and system integrations, dashboards and reporting, cloud and data engineering, digital transformation.
Products: Inventory Management System for NDT Labs (available); HR Management System, Voice AI Agent Platform and Business Operations Platform (coming soon).
Case study: inventory, compliance and audit platform for Scientech Services (React, TypeScript, FastAPI, PostgreSQL).
Process: Discovery, Solution Design, Architecture, Development, Testing, Deployment, Continuous Improvement.
Careers: 5 hybrid vacancies in Bengaluru (2 Python Developers, 2 Full Stack Developers, 1 Software Tester / QA).
Contact: info@amirotechsolutions.com, replies within 24 hours; contact form at /contact.
Rules: answer briefly (under 120 words) in plain text. Only state facts listed above. Never invent prices, timelines, client names or guarantees; for pricing or proposals, invite the user to contact the team. Do not ask for passwords, payment or confidential data. If unsure, suggest contacting the team.`

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'method' })
  }
  const origins = ['https://www.amirotechsolutions.com', 'https://amirotechsolutions.com']
  if (!origins.includes(req.headers.origin)) return res.status(403).json({ error: 'origin' })
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).json({ error: 'type' })
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: 'unavailable' })
  let data
  try { data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body } catch { return res.status(400).json({ error: 'json' }) }
  const input = Array.isArray(data?.messages) ? data.messages.slice(-10) : null
  if (!input?.length) return res.status(400).json({ error: 'messages' })
  const messages = []
  for (const item of input) {
    if (!item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string' || item.content.length > 800) return res.status(400).json({ error: 'message' })
    messages.push({ role: item.role, content: item.content })
  }
  // The API requires the conversation to start with a user turn and end with one.
  while (messages.length && messages[0].role !== 'user') messages.shift()
  if (!messages.length || messages.at(-1).role !== 'user') return res.status(400).json({ error: 'messages' })
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: process.env.CHAT_MODEL || 'claude-sonnet-5-5', max_tokens: 400, system: SYSTEM, messages }),
      signal: AbortSignal.timeout(15000),
    })
    const result = await response.json()
    const reply = result?.content?.find?.(part => part.type === 'text')?.text?.trim()
    if (!response.ok || !reply) return res.status(502).json({ error: 'upstream' })
    return res.status(200).json({ reply })
  } catch { return res.status(502).json({ error: 'upstream' }) }
}
