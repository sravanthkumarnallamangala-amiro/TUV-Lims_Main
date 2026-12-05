const marqueeItems = [
  { name: 'OpenAI GPT-4o & Fine-Tuning', icon: '✦' },
  { name: 'Anthropic Claude 3.5 Sonnet', icon: '✳' },
  { name: 'Amazon Web Services (AWS)', icon: '☁️' },
  { name: 'Microsoft Azure AI', icon: '🔷' },
  { name: 'Meta Llama 3.3 70B', icon: '🦙' },
  { name: 'PostgreSQL + pgvector', icon: '🗄️' },
  { name: 'Python FastAPI Microservices', icon: '⚡' },
  { name: 'LangChain & Multi-Agents', icon: '🔗' },
  { name: 'Docker & Kubernetes Clusters', icon: '📦' },
  { name: 'React 19 & TypeScript', icon: '⚛' },
  { name: 'SOC-2 Type II Aligned', icon: '🛡️' },
  { name: 'ISO/IEC 17025 Compliance', icon: '🔬' },
]

export function TrustMarquee() {
  // Double list for seamless 100% loop
  const duplicated = [...marqueeItems, ...marqueeItems]

  return (
    <div className="marquee-container" aria-label="Enterprise Technology Partners and Standards">
      <div className="marquee-track">
        {duplicated.map((item, idx) => (
          <div key={`${item.name}-${idx}`} className="marquee-badge">
            <span className="marquee-badge__dot" />
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

