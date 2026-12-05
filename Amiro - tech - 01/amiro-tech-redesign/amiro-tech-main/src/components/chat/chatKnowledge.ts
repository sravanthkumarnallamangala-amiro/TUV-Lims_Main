import { office } from '../../routes/office'

export type ChatAction = { label: string; href: string }
export type ChatReply = { text: string; actions?: ChatAction[]; suggestions?: string[] }

type Intent = {
  id: string
  /** Lower-case words or phrases. Phrases score higher than single words. */
  keywords: string[]
  reply: ChatReply
}

const email = 'info@amirotechsolutions.com'

export const welcomeReply: ChatReply = {
  text: 'Hi, I’m Amiro AI, the virtual assistant for Amiro Tech Solutions. I can tell you about our services, products, delivery process and careers, or help you reach the right person on the team. What would you like to know?',
  suggestions: ['What services do you offer?', 'Tell me about your products', 'How does a project start?', 'Open vacancies'],
}

export const fallbackReply: ChatReply = {
  text: 'I’m not completely sure about that one. I can help with our services, products, process, careers and contact details, or you can send your question straight to the team and they will reply within 24 hours.',
  actions: [
    { label: 'Talk to our team', href: '/contact?type=consultation' },
    { label: `Email ${email}`, href: `mailto:${email}` },
  ],
  suggestions: ['What services do you offer?', 'Tell me about your products', 'How can I contact you?'],
}

const intents: Intent[] = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste'],
    reply: welcomeReply,
  },
  {
    id: 'services',
    keywords: ['services', 'service', 'offer', 'what do you do', 'capabilities', 'expertise', 'solutions', 'help with'],
    reply: {
      text: 'We build software and AI systems for real business operations:\n• Custom software, enterprise web apps and SaaS platforms\n• AI & generative AI (assistants, RAG, document intelligence)\n• Voice AI agents for calls, booking and lead qualification\n• Workflow and business-process automation\n• Cloud, data and API / system integrations\n• Dashboards, reporting and digital transformation',
      actions: [{ label: 'Explore services', href: '/services' }],
      suggestions: ['Tell me about AI solutions', 'Do you build Voice AI?', 'How does a project start?'],
    },
  },
  {
    id: 'software',
    keywords: ['custom software', 'web app', 'web application', 'saas', 'enterprise application', 'application development', 'website', 'portal', 'erp', 'crm'],
    reply: {
      text: 'Yes. We design and engineer custom software around your workflows, users and business rules: enterprise web applications, internal tools, SaaS products with clean architecture, dashboards and admin systems. We usually start with a short discovery conversation to map the workflow before proposing a build path.',
      actions: [{ label: 'Discuss custom software', href: '/contact?type=custom-software' }],
      suggestions: ['How does a project start?', 'What is your tech stack?'],
    },
  },
  {
    id: 'ai',
    keywords: ['ai', 'ai solutions', 'artificial intelligence', 'generative', 'genai', 'llm', 'rag', 'chatbot', 'assistant', 'agent', 'agents', 'machine learning', 'gpt'],
    reply: {
      text: 'Our AI work is practical and tied to operations: enterprise assistants and RAG systems that answer from your own documents, document intelligence, AI agents and agentic workflows that trigger business actions, and chatbots like this one for your website or team. We map the use case, data flow and human hand-off first, then build the safest useful first version.',
      actions: [{ label: 'Explore AI opportunities', href: '/contact?type=ai-solution' }],
      suggestions: ['Do you build Voice AI?', 'What is your process?'],
    },
  },
  {
    id: 'voice',
    keywords: ['voice', 'voice ai', 'call', 'calls', 'receptionist', 'phone', 'conversational', 'appointment', 'booking'],
    reply: {
      text: 'Yes, Voice AI is a core capability. We build voice agents that answer customer calls, qualify leads, book appointments, provide support and connect the conversation to your CRM and business systems. A Voice AI Agent Platform is also on our product roadmap and early access requests are open.',
      actions: [
        { label: 'Build a Voice AI agent', href: '/contact?type=voice-ai' },
        { label: 'Request early access', href: '/contact?type=early-access&product=voice-ai' },
      ],
    },
  },
  {
    id: 'automation',
    keywords: ['automation', 'automate', 'workflow', 'workflows', 'integration', 'integrations', 'api', 'apis', 'manual work', 'approvals'],
    reply: {
      text: 'We automate approvals, reporting, notifications, data movement and task routing, and connect your tools through APIs, webhooks and data syncs so teams stop duplicating work. Human approval steps stay in the loop wherever you want control.',
      actions: [{ label: 'Automate a workflow', href: '/contact?type=automation' }],
    },
  },
  {
    id: 'cloud',
    keywords: ['cloud', 'aws', 'azure', 'devops', 'docker', 'data', 'database', 'dashboard', 'dashboards', 'reporting', 'analytics', 'modernize', 'migration'],
    reply: {
      text: 'We handle cloud architecture and secure deployment, platform modernization, data pipelines and databases, plus dashboards and reporting that give leaders live visibility into operations.',
      actions: [{ label: 'Plan a cloud or data project', href: '/contact?type=digital-transformation' }],
    },
  },
  {
    id: 'stack',
    keywords: ['tech stack', 'technology', 'technologies', 'stack', 'react', 'python', 'fastapi', 'typescript', 'node', 'postgres', 'tools'],
    reply: {
      text: 'We choose proven tools around your needs rather than trends. Typical work uses React and TypeScript on the front end, Python, FastAPI and Node.js on the back end, PostgreSQL, Redis and vector databases for data, cloud platforms such as AWS and Azure, and Docker with CI/CD for delivery.',
      actions: [{ label: 'See our services', href: '/services' }],
    },
  },
  {
    id: 'products',
    keywords: ['product', 'products', 'ims', 'inventory', 'ndt', 'hr system', 'hr management', 'demo', 'waitlist', 'early access'],
    reply: {
      text: 'Our product line:\n• Inventory Management System for NDT Labs: available now (inventory, calibration, compliance and audit readiness)\n• HR Management System: coming soon\n• Voice AI Agent Platform: coming soon\n• Business Operations Platform: coming soon (CRM, tasks, approvals, dashboards)',
      actions: [
        { label: 'View products', href: '/products' },
        { label: 'Request a demo', href: '/contact?type=product-demo' },
      ],
    },
  },
  {
    id: 'case',
    keywords: ['case study', 'case studies', 'portfolio', 'clients', 'client', 'projects', 'work', 'scientech', 'example', 'examples', 'experience'],
    reply: {
      text: 'A featured project is an inventory, compliance and audit management platform for Scientech Services, an NDT laboratory. It replaced manual records with a single system for inventory visibility, traceability, compliance tracking and audit readiness, built with React, TypeScript, FastAPI and PostgreSQL.',
      actions: [{ label: 'Read the case study', href: '/case-studies' }],
    },
  },
  {
    id: 'process',
    keywords: ['process', 'how does a project start', 'how do you work', 'methodology', 'steps', 'delivery', 'timeline', 'how long', 'start', 'begin', 'get started', 'onboarding'],
    reply: {
      text: 'Projects follow a clear seven-step model: Discovery, Solution Design, Architecture, Development, Testing, Deployment and Continuous Improvement. Most engagements begin with a focused discovery call, followed by a solution recommendation and a proposal or demo. Timelines depend on scope, so we confirm them after discovery.',
      actions: [
        { label: 'See our process', href: '/process' },
        { label: 'Book a discovery call', href: '/contact?type=consultation' },
      ],
    },
  },
  {
    id: 'pricing',
    keywords: ['price', 'pricing', 'cost', 'quote', 'quotation', 'budget', 'charges', 'rates', 'how much', 'estimate', 'proposal'],
    reply: {
      text: 'We don’t publish fixed prices because scope varies a lot between projects. After a short discovery conversation we share a proposal with deliverables, timeline and commercial terms. Tell us a little about your requirement and the team will come back within 24 hours.',
      actions: [{ label: 'Request a proposal', href: '/contact?type=consultation' }],
    },
  },
  {
    id: 'careers',
    keywords: ['career', 'careers', 'job', 'jobs', 'hiring', 'vacancy', 'vacancies', 'opening', 'openings', 'apply', 'internship', 'recruit', 'developer role', 'tester', 'qa'],
    reply: {
      text: 'We currently have 5 hybrid vacancies in Bengaluru:\n• 2 × Python Developer (Python, FastAPI, Azure)\n• 2 × Full Stack Developer (React, Python, FastAPI, Azure)\n• 1 × Software Tester / QA\nYou can apply from the Careers page; applications open a pre-filled email draft to our team.',
      actions: [{ label: 'View open roles', href: '/careers#open-roles' }],
    },
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'reach', 'talk', 'speak', 'call you', 'phone number', 'human', 'person', 'representative', 'support', 'sales', 'meeting', 'consultation', 'strategy call', 'book'],
    reply: {
      text: `You can reach the team at ${email}. We typically respond within 24 hours. For a project conversation, the quickest route is the contact form: pick your requirement type and we will suggest the best next step.`,
      actions: [
        { label: 'Book a strategy call', href: '/contact?type=consultation' },
        { label: `Email ${email}`, href: `mailto:${email}` },
      ],
    },
  },
  {
    id: 'location',
    keywords: ['location', 'address', 'office', 'where', 'bangalore', 'bengaluru', 'india', 'whitefield', 'map', 'global', 'abroad', 'international'],
    reply: {
      text: `Our office is at ${office.name}, ${office.street}, ${office.city}, ${office.region} ${office.postalCode}, ${office.country}. We are based in Bangalore and serve clients globally.`,
      actions: [{ label: 'Open in Google Maps', href: office.mapUrl }],
    },
  },
  {
    id: 'about',
    keywords: ['about', 'who are you', 'company', 'amiro', 'team', 'mission', 'why amiro', 'why choose'],
    reply: {
      text: 'Amiro Tech Solutions is a Bangalore-based software and AI company. We take a business-first approach: understand the process, users and goals before choosing technology, then combine product thinking, architecture, clean UI/UX and disciplined engineering, with a long-term support mindset after launch.',
      actions: [{ label: 'About Amiro Tech', href: '/about' }],
    },
  },
  {
    id: 'privacy',
    keywords: ['privacy', 'security', 'secure', 'confidential', 'nda', 'data protection', 'gdpr', 'cookies'],
    reply: {
      text: 'Please avoid sharing passwords, payment details or confidential project data in this chat or the contact form. If your project involves sensitive material, contact the team first so a suitable way to share it can be agreed. You can read how enquiry data is handled in our Privacy Policy.',
      actions: [{ label: 'Privacy Policy', href: '/privacy-policy' }],
    },
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank you', 'thx', 'great', 'awesome', 'perfect', 'ok thanks', 'bye', 'goodbye'],
    reply: {
      text: 'You’re welcome! If you’d like to take things further, the team is happy to set up a quick discovery call.',
      actions: [{ label: 'Book a strategy call', href: '/contact?type=consultation' }],
    },
  },
]

function tokenize(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9+&#\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Finds the best matching answer from the site's own content. */
export function localAnswer(message: string): ChatReply {
  const text = ` ${tokenize(message)} `
  if (text.trim().length === 0) return fallbackReply
  let best: { score: number; reply: ChatReply } | null = null
  for (const intent of intents) {
    let score = 0
    for (const keyword of intent.keywords) {
      if (text.includes(` ${keyword} `)) score += keyword.includes(' ') ? 3 : 1.5
    }
    // Greetings should not win against a real question.
    if (intent.id === 'greeting' && text.trim().split(' ').length > 4) score = 0
    if (score > 0 && (!best || score > best.score)) best = { score, reply: intent.reply }
  }
  return best?.reply ?? fallbackReply
}
