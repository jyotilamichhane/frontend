import { useEffect, useRef, useState } from 'react'
import api from '../api/api.js'

const GREETING = "Hi! I'm the CodeWithJyoti assistant. Ask me about .NET, SQL Server, Azure, or anything on this site — I can point you to relevant posts and courses."

function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', content: GREETING }])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [messages, open])

  const send = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || sending) return

    const history = messages.filter(m => m.role !== 'system')
    const nextMessages = [...messages, { role: 'user', content: text }]
    setMessages(nextMessages)
    setInput('')
    setSending(true)

    try {
      const res = await api.post('/chat', { message: text, history })
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.reply }])
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, something went wrong. Please try again." }])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="chat-widget">
      {open && (
        <div className="chat-panel">
          <div className="chat-panel-header">
            <span>CodeWithJyoti Assistant</span>
            <button className="chat-close-btn" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </div>

          <div className="chat-panel-body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chat-bubble chat-bubble-${m.role}`}>
                {m.content}
              </div>
            ))}
            {sending && (
              <div className="chat-bubble chat-bubble-assistant chat-typing">
                <span></span><span></span><span></span>
              </div>
            )}
          </div>

          <form className="chat-panel-input" onSubmit={send}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask a question..."
              disabled={sending}
            />
            <button type="submit" disabled={sending || !input.trim()}>Send</button>
          </form>
        </div>
      )}

      <button className="chat-toggle-btn" onClick={() => setOpen(o => !o)} aria-label="Toggle chat assistant">
        {open ? '×' : '💬'}
      </button>
    </div>
  )
}

export default ChatWidget
