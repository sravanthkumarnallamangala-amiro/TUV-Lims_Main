// @ts-check
/**
 * Company knowledge for the Amiro AI chat assistant.
 * Single source of truth used by BOTH:
 *   - the browser widget (instant answers / offline fallback), and
 *   - api/chat.js (system prompt for the AI model).
 * Keep every statement factual and approved. Do not add unverified numbers.
 */

export const company = {
  name: 'Amiro Tech Solutions Pvt Ltd',
  shortName: 'Amiro Tech',
  email: 'info@amirotechsolutions.com',
  website: 'https://www.amirotechsolutions.com',
  address:
    '3rd Floor, Brigade Tech Park, Block B, Sy. Nos. 134/1, 134/2, Pattandur Agrahara, K.R. Puram Hobli, Whitefield Road, Bengaluru, Karnataka 560066, India',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Brigade%20Tech%20Park%20Block%20B%2C%20Whitefield%20Road%2C%20Bengaluru%20560066',
  linkedin: 'https://www.linkedin.com/company/amirotechsolutions',
  instagram: 'https://www.instagram.com/amirotechsolutions',
}

/** @type {{ id: string, title: string, keywords: string[], answer: string, followUps?: string[] }[]} */
export const knowledge = [
  {
    id: 'about',
    title: 'About Amiro Tech',
    keywords: ['about', 'who', 'company', 'amiro', 'what do you do', 'overview', 'introduce', 'background'],
    answer:
      '**Amiro Tech Solutions Pvt Ltd** is a Bengaluru-based software and AI company. We design, build and support custom applications, AI assistants, Voice AI agents and workflow automation for growing businesses — from discovery through to long-term support.\n\nWe work with clients in India and internationally.',
    followUps: ['What services do you offer?', 'How does a project work?'],
  },
  {
    id: 'services',
    title: 'Services',
    keywords: ['service', 'services', 'offer', 'build', 'develop', 'help', 'capabilit', 'expertise', 'do you do'],
    answer:
      'We work across three practices:\n\n• **Product & Platform Engineering** — custom software, enterprise web applications, SaaS products\n• **Intelligence & Automation** — generative AI, Voice AI agents, AI agents & agentic workflows, business process automation\n• **Integration & Insight** — API & system integrations, dashboards & reporting, digital transformation\n\nSee all details on the [Services page](/services).',
    followUps: ['Tell me about Voice AI', 'What technologies do you use?'],
  },
  {
    id: 'ai',
    title: 'AI & Voice AI',
    keywords: ['ai', 'artificial', 'genai', 'generative', 'llm', 'gpt', 'rag', 'voice', 'agent', 'agents', 'chatbot', 'bot', 'call', 'receptionist'],
    answer:
      'We build practical AI around real operations:\n\n• **Generative AI** — assistants, document intelligence and RAG systems that answer from your business documents\n• **Voice AI agents** — reception, customer support, appointment booking and lead qualification, with handoff to your team\n• **AI agents & agentic workflows** — multi-step tasks across tools, data and business actions\n\nWe start by mapping the use case, data flow and human handoff, then recommend the safest first implementation.',
    followUps: ['Tell me about your products', 'How does a project work?'],
  },
  {
    id: 'products',
    title: 'Products',
    keywords: ['product', 'products', 'ims', 'inventory', 'hr', 'hrms', 'platform', 'demo', 'waitlist', 'early access', 'ndt'],
    answer:
      'Our products:\n\n• **Inventory Management System for NDT Labs** — *available*. Inventory, calibration, compliance and audit management.\n• **HR Management System** — *in development* (waitlist open)\n• **Voice AI Agent Platform** — *in development* (early access)\n• **Business Operations Platform** — *in development*\n\nYou can [request a demo](/contact?type=product-demo) or view the [Products page](/products).',
    followUps: ['Tell me about the case study', 'How do I contact you?'],
  },
  {
    id: 'case',
    title: 'Case study',
    keywords: ['case', 'study', 'client', 'clients', 'portfolio', 'project', 'projects', 'work', 'example', 'scientech', 'experience'],
    answer:
      'Our featured case study is an **inventory and compliance platform for Scientech Services**, an NDT laboratory. It replaced manual records with traceable inventory, calibration and compliance data, giving centralised records, real-time inventory visibility and audit-ready reporting.\n\nRead it on the [Case Study page](/case-studies).',
    followUps: ['How does a project work?', 'What technologies do you use?'],
  },
  {
    id: 'process',
    title: 'Delivery process',
    keywords: ['process', 'how', 'work', 'steps', 'approach', 'methodology', 'timeline', 'start', 'phase', 'agile', 'deliver'],
    answer:
      'Every engagement follows five stages:\n\n1. **Discover** — business problem, users, workflow, success criteria\n2. **Design** — user flows, interface design and architecture, signed off before build\n3. **Build** — focused cycles with scheduled build reviews\n4. **Test & launch** — functional, regression and acceptance testing, then deployment and handover\n5. **Support & improve** — monitoring, support and an improvement backlog\n\nMore on the [Process page](/process).',
    followUps: ['How much does it cost?', 'How do I contact you?'],
  },
  {
    id: 'tech',
    title: 'Technology',
    keywords: ['tech', 'technology', 'technologies', 'stack', 'react', 'python', 'fastapi', 'azure', 'aws', 'cloud', 'database', 'language', 'framework'],
    answer:
      'We use established, well-supported technologies:\n\n• **Frontend** — React, TypeScript, Next.js\n• **Backend** — Python, FastAPI, Node.js, REST APIs\n• **AI** — generative AI, RAG, AI agents, vector databases\n• **Cloud & DevOps** — Microsoft Azure, AWS, Docker, CI/CD\n• **Data** — PostgreSQL, Redis, reporting & dashboards\n• **Integration** — REST, GraphQL, webhooks',
  },
  {
    id: 'pricing',
    title: 'Pricing',
    keywords: ['price', 'pricing', 'cost', 'costs', 'budget', 'quote', 'quotation', 'estimate', 'rate', 'charges', 'fee'],
    answer:
      'Pricing depends on scope, so we don’t publish fixed prices. After a short discovery conversation we share a scoped proposal with deliverables and commercial terms.\n\n[Book a consultation](/contact?type=consultation) to get an estimate for your project.',
    followUps: ['How does a project work?', 'How do I contact you?'],
  },
  {
    id: 'contact',
    title: 'Contact',
    keywords: ['contact', 'email', 'mail', 'reach', 'talk', 'call', 'phone', 'meeting', 'consult', 'consultation', 'book', 'enquiry', 'inquiry'],
    answer:
      'You can reach us at **info@amirotechsolutions.com**, or use the [contact form](/contact) — choose your requirement and we’ll recommend a clear next step.',
    followUps: ['Where is your office?'],
  },
  {
    id: 'location',
    title: 'Office',
    keywords: ['where', 'office', 'location', 'address', 'located', 'bangalore', 'bengaluru', 'india', 'visit', 'map'],
    answer:
      'Our office is at **3rd Floor, Brigade Tech Park, Block B**, Whitefield Road, Bengaluru, Karnataka 560066, India. [Open in Google Maps](' +
      'https://www.google.com/maps/search/?api=1&query=Brigade%20Tech%20Park%20Block%20B%2C%20Whitefield%20Road%2C%20Bengaluru%20560066' +
      ').\n\nWe serve clients in India and internationally, in person and remotely.',
  },
  {
    id: 'careers',
    title: 'Careers',
    keywords: ['career', 'careers', 'job', 'jobs', 'hiring', 'hire', 'vacancy', 'vacancies', 'opening', 'openings', 'intern', 'apply', 'role', 'resume'],
    answer:
      'We’re hiring in **Bengaluru (hybrid)** — 5 vacancies across 3 roles:\n\n• **Python Developer** — 2 vacancies (Python, FastAPI, Azure)\n• **Full Stack Developer** — 2 vacancies (React, Python, FastAPI, Azure)\n• **Software Tester / QA** — 1 vacancy\n\nSee details and apply on the [Careers page](/careers).',
  },
  {
    id: 'privacy',
    title: 'Privacy',
    keywords: ['privacy', 'data', 'gdpr', 'security', 'confidential', 'nda', 'secure', 'cookie', 'cookies'],
    answer:
      'Please don’t share passwords, payment details or confidential data in chat or forms. If your project involves sensitive material, mention it and we’ll agree a secure way to share it. See our [Privacy Policy](/privacy-policy).',
  },
]

export const suggestedQuestions = [
  'What services do you offer?',
  'Tell me about your products',
  'How does a project work?',
  'Are you hiring?',
  'Where is your office?',
]

/** System prompt for the AI model (server side). */
export function buildSystemPrompt() {
  const facts = knowledge.map((k) => `## ${k.title}\n${k.answer}`).join('\n\n')
  return [
    `You are "Amiro Assistant", the website assistant for ${company.name} (${company.website}).`,
    'Answer questions about the company using ONLY the facts below. Be concise (under 120 words), friendly and professional.',
    'Use short paragraphs or bullet points. You may use **bold** and markdown links like [text](/path).',
    'If the answer is not in the facts, say you don’t have that detail and suggest emailing info@amirotechsolutions.com or using the contact form at /contact.',
    'Never invent numbers, prices, client names, certifications, guarantees or timelines. Do not give legal, financial or medical advice.',
    'Politely decline unrelated requests and steer back to how Amiro Tech can help.',
    'Never ask for passwords, payment details or confidential information.',
    '',
    `Company: ${company.name}. Email: ${company.email}. Address: ${company.address}.`,
    '',
    facts,
  ].join('\n')
}

const normalise = (/** @type {string} */ text) => text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ')

/**
 * Instant on-device answer (used when the AI endpoint is not configured or unavailable).
 * @param {string} question
 */
export function localAnswer(question) {
  const q = ` ${normalise(question)} `
  if (/\b(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(q) && q.trim().split(/\s+/).length <= 4) {
    return { answer: 'Hello! 👋 I can tell you about Amiro Tech’s services, products, delivery process, careers or how to get in touch. What would you like to know?', followUps: suggestedQuestions.slice(0, 3) }
  }
  if (/\b(thank|thanks|thx)\b/.test(q)) {
    return { answer: 'You’re welcome! Anything else you’d like to know about Amiro Tech?', followUps: suggestedQuestions.slice(0, 3) }
  }
  let best = null
  let bestScore = 0
  for (const entry of knowledge) {
    let score = 0
    for (const kw of entry.keywords) {
      const k = normalise(kw).trim()
      if (!k) continue
      if (k.includes(' ') ? q.includes(` ${k} `) || q.includes(k) : new RegExp(`\\b${k}`).test(q)) score += k.length > 3 ? 2 : 1
    }
    if (score > bestScore) { bestScore = score; best = entry }
  }
  if (best && bestScore > 0) return { answer: best.answer, followUps: best.followUps ?? [] }
  return {
    answer:
      'I don’t have that detail yet. Our team can help directly — email **info@amirotechsolutions.com** or use the [contact form](/contact).\n\nI can tell you about our services, products, process, technology, careers or office.',
    followUps: suggestedQuestions.slice(0, 3),
  }
}
