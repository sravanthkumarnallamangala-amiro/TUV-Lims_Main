import { useState } from 'react'
import { Button, Card, Container, Icon, PageHero, Section } from '../components/common'

const roles = [
  {
    id: 'python-developer', title: 'Python Developer', discipline: 'Backend engineering',
    vacancies: 2, experience: 'Up to 2 years',
    skills: ['Python', 'FastAPI', 'Azure'],
    description: 'Build the APIs and cloud services that power practical business software.',
    responsibilities: ['Develop and maintain REST APIs with Python and FastAPI.', 'Connect application services with databases and external APIs.', 'Support deployment, troubleshooting, and application monitoring on Azure.', 'Write maintainable code, add tests, and participate in code reviews.'],
    requirements: ['Up to 2 years of development experience.', 'Working knowledge of Python, FastAPI, and REST API fundamentals.', 'Familiarity with Microsoft Azure and cloud application deployment.', 'Understanding of databases, Git, debugging, and basic testing.'],
  },
  {
    id: 'full-stack-developer', title: 'Full Stack Developer', discipline: 'Product engineering',
    vacancies: 2, experience: 'Up to 2 years',
    skills: ['React', 'Python', 'FastAPI', 'Azure'],
    description: 'Connect thoughtful React interfaces with dependable Python services, from browser to cloud.',
    responsibilities: ['Build responsive, accessible interfaces using React.', 'Develop Python and FastAPI services and connect them to the frontend.', 'Work with databases, API integrations, and Azure deployments.', 'Test and troubleshoot features across the application stack.'],
    requirements: ['Up to 2 years of development experience.', 'Working knowledge of React, JavaScript, HTML, and CSS.', 'Experience building APIs with Python and FastAPI.', 'Familiarity with Azure, databases, Git, and responsive web development.'],
  },
  {
    id: 'software-tester', title: 'Software Tester / QA', discipline: 'Quality assurance',
    vacancies: 1, experience: '',
    skills: ['Manual Testing', 'API Testing', 'Regression Testing'],
    description: 'Help deliver dependable software by testing web applications, validating APIs, and identifying issues before release.',
    responsibilities: ['Create and execute test cases for web applications and APIs.', 'Document defects with clear reproduction steps and verify fixes.', 'Perform functional and regression testing across releases.', 'Collaborate with developers to improve product quality.'],
    requirements: ['Understanding of software testing fundamentals and test case design.', 'Familiarity with testing web interfaces and REST APIs.', 'Attention to detail and clear communication when reporting defects.'],
  },
]

const totalVacancies = roles.reduce((total, role) => total + role.vacancies, 0)
const teams = [...new Set(roles.map(role => role.discipline))]
const skills = [...new Set(roles.flatMap(role => role.skills))]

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
  const [copyStatus, setCopyStatus] = useState('')
  async function copyApplication(title: string) {
    try {
      await navigator.clipboard.writeText(`To: info@amirotechsolutions.com\nSubject: Career application — ${title}\n\nPlease attach your resume and include your experience, current location, and availability.`)
      setCopyStatus('Copied. Paste these details into your email service, attach your resume, and send your application.')
    } catch {
      setCopyStatus('Copy is unavailable in this browser. Select and copy the email address and subject shown above.')
    }
  }
  const filteredRoles = roles.filter(role =>
    (!team || role.discipline === team) && (!technology || role.skills.includes(technology)) &&
    `${role.title} ${role.description} ${role.skills.join(' ')} Bangalore Bengaluru Hybrid`.toLowerCase().includes(search.trim().toLowerCase()),
  )
  const hasFilters = Boolean(search || team || technology)
  const matchingVacancies = filteredRoles.reduce((total, role) => total + role.vacancies, 0)
  function resetFilters() { setSearch(''); setTeam(''); setTechnology('') }
  return <>
    <PageHero
      crumb="Careers"
      eyebrow="Careers"
      title="Build useful software. Grow with us."
      lead="Bring your curiosity and engineering skills to software, AI and cloud solutions built around real business needs."
      actions={<Button href="#open-roles" size="lg">View open roles <Icon name="arrow" /></Button>}
      aside={<dl>
        <dt>Open vacancies</dt><dd>{totalVacancies} across {roles.length} roles</dd>
        <dt>Location</dt><dd>Bengaluru, India · Hybrid</dd>
        <dt>Core stack</dt><dd>Python · FastAPI · React · Azure</dd>
      </dl>}
    />

    <Section id="open-roles" aria-labelledby="roles-heading">
      <Container>
        <div className="section-head-row" style={{ marginBottom: 32 }}>
          <div className="section-header">
            <p className="eyebrow">Open roles</p>
            <h2 className="section-header__title" id="roles-heading">Current openings</h2>
          </div>
          <p className="muted">{totalVacancies} vacancies across development and quality assurance.</p>
        </div>
        <div className="filters" role="search" aria-label="Find a career opportunity">
          <label className="field">Search<input type="search" placeholder="Job title or keyword" value={search} onChange={event => setSearch(event.target.value)} /></label>
          <label className="field">Team<select value={team} onChange={event => setTeam(event.target.value)}><option value="">All teams</option>{teams.map(item => <option key={item}>{item}</option>)}</select></label>
          <label className="field">Skills<select value={technology} onChange={event => setTechnology(event.target.value)}><option value="">All skills</option>{skills.map(skill => <option key={skill}>{skill}</option>)}</select></label>
        </div>
        <div className="results"><p role="status">{matchingVacancies} {matchingVacancies === 1 ? 'vacancy' : 'vacancies'} across {filteredRoles.length} {filteredRoles.length === 1 ? 'role' : 'roles'}{hasFilters ? ' matching your search' : ''}</p>{hasFilters && <button type="button" onClick={resetFilters}>Clear filters</button>}</div>
        <div className="jobs">{filteredRoles.map(role => <Card className="job" id={role.id} key={role.id}>
          <div>
            <span className="job__team">{role.discipline}</span>
            <h3>{role.title}</h3>
            <ul className="job__meta" aria-label="Role information">
              <li><Icon name="pin" />Bengaluru</li>
              <li><Icon name="briefcase" />Hybrid</li>
              {role.experience && <li><Icon name="clock" />{role.experience}</li>}
              <li><Icon name="users" />{role.vacancies} {role.vacancies === 1 ? 'vacancy' : 'vacancies'}</li>
            </ul>
          </div>
          <div><Button type="button" variant={applyingFor === role.id ? 'secondary' : 'primary'} aria-expanded={applyingFor === role.id} aria-controls={`${role.id}-application`} onClick={() => { setApplyingFor(applyingFor === role.id ? null : role.id); setCopyStatus('') }}>{applyingFor === role.id ? 'Close' : 'Apply now'}<span className="sr-only"> — {role.title}</span></Button></div>
          <p>{role.description}</p>
          <div className="tags" aria-label="Technology stack">{role.skills.map(skill => <span className="tag" key={skill}>{skill}</span>)}</div>
          {applyingFor === role.id && <section className="apply-panel" id={`${role.id}-application`} aria-label={`Apply for ${role.title}`}>
            <h4>Apply for {role.title}</h4>
            <p>Send your resume with your experience, current location and availability.</p>
            <dl><dt>Email</dt><dd>info@amirotechsolutions.com</dd><dt>Subject</dt><dd>Career application — {role.title}</dd></dl>
            <div className="actions">
              <Button href={webmailLink(role.title, 'gmail')} size="sm" variant="secondary" target="_blank" rel="noopener noreferrer">Open Gmail <Icon name="external" /></Button>
              <Button href={webmailLink(role.title, 'outlook')} size="sm" variant="secondary" target="_blank" rel="noopener noreferrer">Open Outlook <Icon name="external" /></Button>
              <Button href={applicationLink(role.title)} size="sm" variant="secondary">Email app</Button>
              <Button size="sm" variant="ghost" onClick={() => copyApplication(role.title)}>Copy details</Button>
            </div>
            <p>Attach your resume, review and send. No application is sent automatically. You may need to sign in to your email service.</p>
            {copyStatus && <p role="status">{copyStatus}</p>}
            <p>See our <a href="/privacy-policy">Privacy Policy</a> for how application data is handled.</p>
          </section>}
          <details><summary>Role details</summary><div><div><h4>What you’ll work on</h4><ul className="check-list">{role.responsibilities.map(item => <li key={item}>{item}</li>)}</ul></div><div><h4>What you’ll bring</h4><ul className="check-list">{role.requirements.map(item => <li key={item}>{item}</li>)}</ul></div></div></details>
        </Card>)}</div>
        {filteredRoles.length === 0 && <div className="empty"><h3>No matching roles</h3><p className="muted">Try another keyword or clear your filters.</p><Button type="button" variant="secondary" onClick={resetFilters}>View all roles</Button></div>}
      </Container>
    </Section>
  </>
}
