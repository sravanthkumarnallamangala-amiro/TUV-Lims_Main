import { useState } from 'react'
import { AiChatBox } from './AiChatBox'

export function AiFloatingDock() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <>
      <aside className="ai-floating-dock" aria-label="Amiro AI status and live quick demo">
        <span className="ai-floating-dock__dot" />
        <div className="ai-floating-dock__text">
          <strong>AMIRO AI // 240ms</strong>
          <small>{isPlaying ? 'Audio Sample Playing...' : 'Sub-300ms Online'}</small>
        </div>

        <button
          type="button"
          className="ai-voice-sim__play-btn"
          style={{ padding: '0.3rem 0.75rem', fontSize: '0.72rem' }}
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label="Toggle voice sample"
        >
          {isPlaying ? '⏸ Pause' : '▶ Voice AI'}
        </button>

        {/* Unified AI Chat Button inside the dock - ZERO OVERLAPS */}
        <button
          type="button"
          className={`ai-dock-chat-btn ${isChatOpen ? 'ai-dock-chat-btn--active' : ''}`}
          onClick={() => setIsChatOpen(!isChatOpen)}
          aria-label="Toggle Amiro AI Chat"
          title="Chat with Amiro AI Assistant"
        >
          <span className="ai-dock-chat-sparkle">✦</span>
          <span>{isChatOpen ? 'Close AI' : 'Ask AI'}</span>
        </button>
      </aside>

      {/* Interactive AI Chatbox directly controlled - no floating button duplicate */}
      <AiChatBox
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        showTrigger={false}
      />
    </>
  )
}
