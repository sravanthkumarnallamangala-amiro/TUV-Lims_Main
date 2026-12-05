import { useState } from 'react'
import { Button, Container, Section } from '../components/common'

interface Role {
  id: string
  title: string
  discipline: string
  vacancies: number
  experience: string
  skills: string[]
  description: string
  responsibilities: string[]
  requirements: string[]
}

const ROLES: Role[] = [
  {
    id: 'python-developer',
    title: 'Python Backend Engineer',
    discipline: 'Backend Engineering',
    vacancies: 2,
    experience: 'Up to 2 years',
    skills: ['Python', 'FastAPI', 'Azure', 'PostgreSQL', 'Docker'],
    description: 'Design and deploy high-throughput microservices, vector search pipelines, and REST/WebSocket APIs that power production enterprise software.',
    responsibilities: [
      'Develop, test, and maintain asynchronous REST and WebSocket APIs using Python and FastAPI.',
      'Integrate LLM vector stores (pgvector, Redis) with deterministic validation guardrails.',
      'Support cloud deployment, containerization (Docker), and application telemetry on Azure.',
      'Write clean, well-tested code with rigorous automated unit and regression test coverage.',
    ],
    requirements: [
      'Up to 2 years of professional software development experience.',
      'Proficiency in Python 3.11+, FastAPI or Flask, and asynchronous I/O fundamentals.',
      'Hands-on experience with relational databases (PostgreSQL) and RESTful API architecture.',
      'Familiarity with cloud platforms (Azure or AWS), Docker containers, and Git workflows.',
    ],
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Engineer',
    discipline: 'Product Engineering',
    vacancies: 2,
    experience: 'Up to 2 years',
    skills: ['React 19', 'TypeScript', 'Python', 'FastAPI', 'Tailwind'],
    description: 'Connect high-performance React user interfaces with dependable Python backend microservices, creating seamless, low-latency enterprise applications.',
    responsibilities: [
      'Build responsive, accessible web interfaces using React 19, TypeScript, and modern CSS/Tailwind.',
      'Architect and consume Python/FastAPI microservices and real-time WebSocket feeds.',
      'Implement client-side state management, responsive telemetry charts, and interactive simulators.',
      'Work with database migrations, API integrations, and cloud hosting workflows.',
    ],
    requirements: [
      'Up to 2 years of software engineering experience across frontend and backend stacks.',
      'Solid foundations in React, TypeScript, modern JavaScript (ES6+), and HTML5/CSS3.',
      'Experience building and consuming RESTful APIs with Python and FastAPI.',
      'Familiarity with Git, responsive UI design principles, and component-driven architecture.',
    ],
  },
  {
    id: 'software-tester',
    title: 'Software QA & Test Automation Engineer',
    discipline: 'Quality Assurance',
    vacancies: 1,
    experience: 'Up to 2 years',
    skills: ['Manual Testing', 'API Testing', 'Postman', 'Cypress', 'Regression'],
    description: 'Ensure absolute software resilience by testing web interfaces, validating API payloads, simulating edge cases, and verifying regulatory audit compliance.',
    responsibilities: [
      'Author comprehensive test suites and execution matrices for web platforms and REST APIs.',
      'Perform functional, regression, boundary, and performance testing across release cycles.',
      'Document defects with precise reproduction steps, video evidence, and log traces.',
      'Collaborate with developers and architects to improve product quality and automated test coverage.',
    ],
    requirements: [
      'Strong grasp of software testing methodologies, test case design, and QA lifecycles.',
      'Hands-on experience with API testing tools like Postman, Bruno, or curl.',
      'Meticulous attention to detail and clear, proactive written communication.',
      'Bonus: Familiarity with test automation frameworks (Cypress, Playwright, or PyTest).',
    ],
  },
  {
    id: 'voice-ai-engineer',
    title: 'Voice AI & Telephony Engineer',
    discipline: 'AI Systems Engineering',
    vacancies: 1,
    experience: '1 – 3 years',
    skills: ['WebRTC', 'Python', 'Whisper STT', 'SIP / Asterisk', 'Neural TTS'],
    description: 'Engineer sub-300ms conversational audio pipelines, streaming speech-to-text integration, and real-time telephony bridges for enterprise contact centers.',
    responsibilities: [
      'Optimize real-time audio streaming pipelines using WebRTC, WebSocket, and SIP gateways.',
      'Integrate streaming Whisper speech recognition with ultra-low latency neural text-to-speech models.',
      'Benchmark packet jitter, round-trip audio latency, and interruption-handling algorithms.',
      'Collaborate with client telephony teams to connect Amiro Voice AI with PBX and Twilio trunks.',
    ],
    requirements: [
      '1 to 3 years experience with real-time audio systems, WebRTC, or telephony VoIP/SIP engineering.',
      'Strong Python and network socket programming capabilities.',
      'Understanding of acoustic buffers, audio codecs (Opus, PCM), and latency profiling.',
      'Passion for building natural, fluid conversational AI agents.',
    ],
  },
]

const totalVacancies = ROLES.reduce((total, role) => total + role.vacancies, 0)
const teams = [...new Set(ROLES.map((r) => r.discipline))]
const allSkills = [...new Set(ROLES.flatMap((r) => r.skills))]

const CULTURE_PILLARS = [
  {
    icon: '🚀',
    title: 'High-Density Engineering, Zero Red Tape',
    desc: 'We operate in small, autonomous squads of senior builders. No endless meetings or corporate bureaucracy—just focused problem solving and shipping real code every two weeks.',
  },
  {
    icon: '⚡',
    title: 'Modern AI & Systems Stack',
    desc: 'Work hands-on with bleeding-edge technologies: streaming WebRTC audio, local Llama-3.3 enclaves, pgvector, Redis, Docker, and private cloud VPCs.',
  },
  {
    icon: '🎯',
    title: 'Mission-Critical Real-World Impact',
    desc: 'Your software runs live in production across clinical hospitals, international freight ports, and NDT testing laboratories. What you build directly powers vital operations.',
  },
  {
    icon: '🤝',
    title: 'Competitive Pay, Equity & Mentorship',
    desc: 'We offer tier-1 compensation packages, equity ownership, continuous learning stipends, and direct mentorship from our experienced engineering leads in Bengaluru.',
  },
]

const HIRING_STEPS = [
  {
    step: '01',
    title: 'Introductory Discovery Call',
    time: '30 Minutes',
    desc: 'A relaxed conversation with an engineering lead to discuss your background, engineering interests, and what you are looking for in your next role.',
  },
  {
    step: '02',
    title: 'Practical Coding / Architecture Review',
    time: '60 Minutes',
    desc: 'A collaborative, real-world problem-solving session. Zero esoteric LeetCode trivia—we focus on realistic API design, debugging, or UI architecture.',
  },
  {
    step: '03',
    title: 'System Design & Cultural Alignment',
    time: '45 Minutes',
    desc: 'Meet our senior technical leadership to discuss engineering philosophy, past production challenges, and how we collaborate at Amiro Tech.',
  },
  {
    step: '04',
    title: 'Offer & Rapid Onboarding',
    time: 'Within 48 Hours',
    desc: 'Transparent offer details covering compensation, equity, equipment setup, and flexible start date. We make decisions quickly without dragging.',
  },
]

const PERKS = [
  { icon: '💻', title: 'Top-Tier Hardware', desc: 'Latest Apple M-series MacBook Pro or high-end Linux development workstation.' },
  { icon: '🏥', title: 'Comprehensive Health Cover', desc: 'Comprehensive medical insurance for you and your immediate family members.' },
  { icon: '📚', title: 'Learning & Conference Fund', desc: 'Annual budget for books, AI certifications, technical courses, and conference travel.' },
  { icon: '☕', title: 'Hybrid Culture in Bengaluru', desc: 'Flexible hybrid rhythm blending collaborative in-office sprints with quiet remote focus.' },
]

function applicationLink(title: string) {
  return `mailto:info@amirotechsolutions.com?subject=${encodeURIComponent(`Career application — ${title}`)}&body=${encodeURIComponent(`Hello Amiro Tech team,\n\nI would like to apply for the ${title} role.\n\nName:\nExperience:\nCurrent location:\nNotice period / availability:\nPortfolio or project links (optional):\n\nI have attached my resume.\n\nThank you.`)}`
}

function webmailLink(title: string, provider: 'gmail' | 'outlook') {
  const draft = new URL(applicationLink(title))
  const subject = draft.searchParams.get('subject') ?? ''
  const body = draft.searchParams.get('body') ?? ''
  if (provider === 'gmail') {
    return `https://mail.google.com/mail/?${new URLSearchParams({ view: 'cm', fs: '1', to: 'info@amirotechsolutions.com', su: subject, body })}`
  }
  return `https://outlook.live.com/mail/0/deeplink/compose?${new URLSearchParams({ to: 'info@amirotechsolutions.com', subject, body })}`
}

export function CareersPage() {
  const [search, setSearch] = useState('')
  const [team, setTeam] = useState('')
  const [technology, setTechnology] = useState('')
  const [applyingFor, setApplyingFor] = useState<string | null>(null)
  const [expandedRole, setExpandedRole] = useState<string | null>(null)
  const [copyStatus, setCopyStatus] = useState('')

  async function copyApplication(title: string) {
    try {
      await navigator.clipboard.writeText(`To: info@amirotechsolutions.com\nSubject: Career application — ${title}\n\nPlease attach your resume and include your experience, current location, and availability.`)
      setCopyStatus('✓ Details copied! Paste into your email, attach your resume, and send.')
    } catch {
      setCopyStatus('Copy is unavailable in this browser. Please email info@amirotechsolutions.com directly.')
    }
  }

  const filteredRoles = ROLES.filter((role) =>
    (!team || role.discipline === team) &&
    (!technology || role.skills.includes(technology)) &&
    `${role.title} ${role.description} ${role.skills.join(' ')} Bangalore Bengaluru Hybrid`.toLowerCase().includes(search.trim().toLowerCase()),
  )

  const hasFilters = Boolean(search || team || technology)
  const matchingVacancies = filteredRoles.reduce((total, role) => total + role.vacancies, 0)

  function resetFilters() {
    setSearch('')
    setTeam('')
    setTechnology('')
  }

  return (
    <div className="careers-page">
      {/* 1. HERO SECTION */}
      <Section className="careers-hero-section page-hero" spacing="spacious">
        <Container>
          <div className="careers-hero__layout">
            <div className="careers-hero__content">
              <p className="careers-premium-hero__eyebrow page-hero__eyebrow">
                <span className="navbar__badge-dot" />
                <span className="careers-hero-eyebrow-text">ENGINEERING RECRUITMENT • BENGALURU AI LAB</span>
              </p>
              <h1 className="careers-hero-h1 page-hero__title">
                <strong className="text-shimmer">Build Production AI Systems.</strong>
                <span className="hero-h1-sub">Ship Real Software With Us.</span>
              </h1>
              <p className="careers-lead">
                Bring your curiosity and engineering rigor to our forward-deployed team in Bengaluru. We design sub-300ms Voice AI, autonomous multi-agent pipelines, and mission-critical enterprise platforms that run real businesses.
              </p>

              <div className="services-hero-trust-strip">
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>{totalVacancies} Open Vacancies Across {ROLES.length} Roles</span>
                </div>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>Bengaluru HQ (Whitefield) • Hybrid</span>
                </div>
                <div className="services-trust-item">
                  <span className="services-trust-check">✓</span>
                  <span>React 19 • Python • FastAPI • Azure • WebRTC</span>
                </div>
              </div>

              <div className="careers-hero__actions">
                <Button href="#open-roles" size="lg">
                  Explore Open Positions <span aria-hidden="true">↓</span>
                </Button>
                <Button href="#hiring-process" size="lg" variant="secondary">
                  Our Hiring Process
                </Button>
              </div>
            </div>

            {/* Hero Summary Badge Aside */}
            <aside className="careers-hero__stat-card border-beam" aria-label="Current opportunities">
              <span className="stat-card-badge">BENGALURU AI LAB // OPEN ROLES</span>
              <div className="stat-card-count">
                <strong>{String(totalVacancies).padStart(2, '0')}</strong>
                <span>Active Engineering Vacancies</span>
              </div>
              <p className="stat-card-location">📍 Whitefield, Bengaluru • Hybrid Flexible Rhythm</p>
              <div className="stat-card-stack">
                <span>Python</span> / <span>FastAPI</span> / <span>React 19</span> / <span>Azure</span> / <span>WebRTC</span>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* 2. ENGINEERING CULTURE PILLARS */}
      <Section className="page-section" spacing="spacious">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">WHY AMIRO TECH</div>
            <h2>Why Engineers Choose to Build Here</h2>
            <p>We are a high-density team where every line of code matters and bureaucracy is strictly rejected.</p>
          </header>

          <div className="careers-culture-grid">
            {CULTURE_PILLARS.map((c) => (
              <div key={c.title} className="careers-culture-card border-beam">
                <span className="culture-icon">{c.icon}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. OPEN POSITIONS & INTERACTIVE FILTERS */}
      <Section className="careers-openings" id="open-roles" spacing="spacious">
        <Container>
          <header className="services-clean-header services-clean-header--center" style={{ marginBottom: '2rem' }}>
            <div className="services-clean-header__badge">CURRENT OPENINGS</div>
            <h2>Available Positions in Bengaluru</h2>
            <p>Find your next engineering role. We review every application carefully within 48 hours.</p>
          </header>

          {/* Interactive Filters Bar */}
          <div className="careers-filters-bar" role="search" aria-label="Find a career opportunity">
            <div className="filter-search-wrap">
              <span className="filter-search-icon">🔍</span>
              <input
                type="search"
                placeholder="Search by job title or keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="careers-search-input"
              />
            </div>
            <div className="filter-select-wrap">
              <select value={team} onChange={(e) => setTeam(e.target.value)} className="careers-select">
                <option value="">All Teams ({teams.length})</option>
                {teams.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
            <div className="filter-select-wrap">
              <select value={technology} onChange={(e) => setTechnology(e.target.value)} className="careers-select">
                <option value="">All Skills ({allSkills.length})</option>
                {allSkills.map((skill) => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter Status Results Bar */}
          <div className="careers-results-status">
            <span>
              Showing <strong>{matchingVacancies}</strong> {matchingVacancies === 1 ? 'vacancy' : 'vacancies'} across <strong>{filteredRoles.length}</strong> {filteredRoles.length === 1 ? 'role' : 'roles'}
              {hasFilters && ' matching your criteria'} • Bengaluru (Whitefield) • Hybrid
            </span>
            {hasFilters && (
              <button type="button" onClick={resetFilters} className="clear-filters-btn">
                Clear Filters ✕
              </button>
            )}
          </div>

          {/* Job Openings Grid */}
          <div className="careers-jobs-list">
            {filteredRoles.map((role) => (
              <article className="careers-job-card border-beam" id={role.id} key={role.id}>
                <div className="job-card-header">
                  <div>
                    <span className="job-discipline-badge">{role.discipline}</span>
                    <h3 className="job-title">{role.title}</h3>
                    <div className="job-meta-row">
                      <span>📍 Bengaluru (Hybrid)</span>
                      <span>⏱ {role.experience}</span>
                      <span className="job-vacancies-pill">● {role.vacancies} {role.vacancies === 1 ? 'Vacancy' : 'Vacancies'}</span>
                    </div>
                  </div>
                  <button
                    className="careers-apply-trigger-btn"
                    type="button"
                    aria-expanded={applyingFor === role.id}
                    onClick={() => {
                      setApplyingFor(applyingFor === role.id ? null : role.id)
                      setCopyStatus('')
                    }}
                  >
                    {applyingFor === role.id ? 'Close Application ✕' : 'Apply Now →'}
                  </button>
                </div>

                <p className="job-description">{role.description}</p>

                {/* Tech Stack Tags */}
                <div className="job-tech-tags">
                  {role.skills.map((skill) => (
                    <span key={skill} className="job-tech-tag">{skill}</span>
                  ))}
                </div>

                {/* Expandable Role Details */}
                <div className="job-details-accordion">
                  <button
                    type="button"
                    className="job-expand-btn"
                    onClick={() => setExpandedRole(expandedRole === role.id ? null : role.id)}
                  >
                    <span>{expandedRole === role.id ? '▼ Hide Full Role Responsibilities & Requirements' : '► View Full Role Responsibilities & Requirements'}</span>
                  </button>

                  {expandedRole === role.id && (
                    <div className="job-expanded-content">
                      <div className="job-content-col">
                        <h4>What You Will Work On:</h4>
                        <ul>
                          {role.responsibilities.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="job-content-col">
                        <h4>What You Bring to the Team:</h4>
                        <ul>
                          {role.requirements.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Application Panel Drawer */}
                {applyingFor === role.id && (
                  <section className="careers-apply-panel" aria-label={`Apply for ${role.title}`}>
                    <div className="apply-panel-header">
                      <div>
                        <h4>Apply for {role.title}</h4>
                        <p>Send your resume with your current location, notice period, and portfolio/code links.</p>
                      </div>
                      <div className="apply-routing-pill">
                        Direct Email: <strong>info@amirotechsolutions.com</strong>
                      </div>
                    </div>

                    <div className="apply-options-row">
                      <a href={webmailLink(role.title, 'gmail')} target="_blank" rel="noopener noreferrer" className="apply-webmail-btn">
                        ✉ Open in Gmail ↗
                      </a>
                      <a href={webmailLink(role.title, 'outlook')} target="_blank" rel="noopener noreferrer" className="apply-webmail-btn">
                        ✉ Open in Outlook ↗
                      </a>
                      <button type="button" onClick={() => copyApplication(role.title)} className="apply-copy-btn">
                        📋 Copy Application Details
                      </button>
                    </div>

                    {copyStatus && <p className="apply-copy-status">{copyStatus}</p>}
                    <p className="apply-hint">
                      We respect your time. All applications receive a response from our engineering hiring team within 48 hours.
                    </p>
                  </section>
                )}
              </article>
            ))}

            {filteredRoles.length === 0 && (
              <div className="careers-empty-box">
                <h3>No matching roles found</h3>
                <p>Try searching with another keyword or clear your filters to view all openings.</p>
                <Button onClick={resetFilters} variant="secondary">View All Openings</Button>
              </div>
            )}
          </div>
        </Container>
      </Section>

      {/* 4. TRANSPARENT 4-STEP HIRING PROCESS */}
      <Section className="page-section page-section--soft" id="hiring-process" spacing="spacious">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">TRANSPARENT PROCESS</div>
            <h2>What to Expect in Our Hiring Loop</h2>
            <p>A fast, respectful interview process designed to see how we build software together.</p>
          </header>

          <div className="hiring-steps-grid">
            {HIRING_STEPS.map((s) => (
              <div key={s.step} className="hiring-step-card border-beam">
                <div className="hiring-step-header">
                  <span className="hiring-step-num">{s.step}</span>
                  <span className="hiring-step-time">{s.time}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. BENEFITS & PERKS */}
      <Section className="page-section" spacing="spacious">
        <Container>
          <header className="services-clean-header services-clean-header--center">
            <div className="services-clean-header__badge">BENEFITS &amp; PERKS</div>
            <h2>Engineered for Focus &amp; Well-Being</h2>
            <p>Everything you need to do your best work without distractions.</p>
          </header>

          <div className="careers-perks-grid">
            {PERKS.map((p) => (
              <div key={p.title} className="careers-perk-card">
                <span className="perk-icon">{p.icon}</span>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  )
}
