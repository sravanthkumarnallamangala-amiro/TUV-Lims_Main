import type { IconName } from '../components/brand/Icon'

export const coreServices: { title: string; icon: IconName; description: string; points: string[]; type: string }[] = [
  { title: 'Custom Software Development', icon: 'code', type: 'Custom Software', description: 'Enterprise applications and SaaS platforms built around your workflows, users and business rules.', points: ['Enterprise applications', 'SaaS platforms', 'Operational systems'] },
  { title: 'AI & Generative AI Solutions', icon: 'brain', type: 'AI Solution', description: 'Enterprise assistants and RAG systems that help teams find answers in business documents.', points: ['Generative AI', 'Intelligent agents', 'Document intelligence'] },
  { title: 'Voice AI & Conversational Systems', icon: 'mic', type: 'Voice AI', description: 'Voice agents for customer support, appointment booking and lead qualification.', points: ['Voice agents', 'Call automation', 'Conversational workflows'] },
  { title: 'Workflow & Business Automation', icon: 'workflow', type: 'Automation', description: 'Connect approvals, routing and system updates to remove repetitive manual work.', points: ['Process orchestration', 'Approvals & routing', 'System triggers'] },
  { title: 'Cloud & Platform Engineering', icon: 'cloud', type: 'Cloud & Platform Engineering', description: 'Cloud application development and platform modernization built for reliable growth.', points: ['Cloud architecture', 'Platform modernization', 'Secure deployment'] },
  { title: 'Data & API Engineering', icon: 'plug', type: 'System Integration', description: 'Integrations, data pipelines and reporting that connect the systems your business runs on.', points: ['API ecosystems', 'Data pipelines', 'System integration'] },
]

export const deliverySteps = [
  { title: 'Discovery', description: 'Clarify the business problem, users, workflow, success criteria and constraints.' },
  { title: 'Solution Design', description: 'Define the right product shape, user flow, features and implementation roadmap.' },
  { title: 'Architecture', description: 'Create a scalable technical foundation for data, integrations, AI and future growth.' },
  { title: 'Development', description: 'Build clean, maintainable software with practical engineering discipline.' },
  { title: 'Testing', description: 'Validate functionality, usability, edge cases and business-critical workflows.' },
  { title: 'Deployment', description: 'Launch the system, support handover, train users and monitor adoption.' },
  { title: 'Continuous Improvement', description: 'Measure usage, improve workflows and add features as the business evolves.' },
]

export const whyAmiro: { title: string; icon: IconName; description: string }[] = [
  { title: 'Business-first approach', icon: 'target', description: 'We understand your process before choosing the technology.' },
  { title: 'Custom-built solutions', icon: 'code', description: 'Software shaped around how your teams actually work.' },
  { title: 'AI + Voice AI expertise', icon: 'brain', description: 'Intelligent products powered by production-ready AI.' },
  { title: 'Scalable architecture', icon: 'layers', description: 'Secure, resilient systems engineered for growth.' },
  { title: 'Clean UI/UX', icon: 'browser', description: 'Modern interfaces that are fast, clear and easy to adopt.' },
  { title: 'Long-term support mindset', icon: 'heart', description: 'We think beyond launch and support continuous improvement.' },
]

export const techGroups = [
  { title: 'Frontend', items: ['React', 'TypeScript', 'Responsive UI'] },
  { title: 'Backend', items: ['Python', 'FastAPI', 'Node.js', 'REST APIs'] },
  { title: 'AI & LLMs', items: ['Generative AI', 'RAG', 'AI agents', 'Voice AI'] },
  { title: 'Data', items: ['PostgreSQL', 'Redis', 'Vector databases'] },
  { title: 'Cloud', items: ['AWS', 'Azure', 'Containers', 'Serverless'] },
  { title: 'DevOps', items: ['Docker', 'CI/CD', 'Monitoring', 'Workflows'] },
]
