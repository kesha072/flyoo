import { useState, useEffect, useRef } from 'react'
import { checkBackendHealth, sendChatMessage } from './services/api'
import './App.css'

type Message = {
  role: 'user' | 'assistant'
  text: string
}

type Chat = {
  id: number
  title: string
  messages: Message[]
}

const suggestions = [
  {
    icon: '🥬',
    title: 'Fresh vegetables',
    prompt: 'Find fresh vegetables near me',
  },
  {
    icon: '🍎',
    title: 'Fruits',
    prompt: 'Show me fresh fruits',
  },
  {
    icon: '🛒',
    title: 'Groceries',
    prompt: 'I need everyday groceries',
  },
  {
    icon: '💰',
    title: 'Budget shopping',
    prompt: 'Help me shop under ₹500',
  },
]

function App() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [backendStatus, setBackendStatus] = useState('Checking...')

  // LOCATION STATE
  const [location, setLocation] = useState('')
  const [savedLocation, setSavedLocation] = useState('')

  const [chatHistory, setChatHistory] = useState<Chat[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('flyoo-chats') || '[]')
    } catch {
      return []
    }
  })

  const messagesEndRef = useRef<HTMLDivElement>(null)

  // BACKEND HEALTH CHECK
  useEffect(() => {
    checkBackendHealth()
      .then(() => setBackendStatus('Connected'))
      .catch(() => setBackendStatus('Disconnected'))
  }, [])

  // AUTO SCROLL
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    })
  }, [messages])

  // SAVE CHAT HISTORY
  useEffect(() => {
    localStorage.setItem('flyoo-chats', JSON.stringify(chatHistory))
  }, [chatHistory])

  // SAVE MANUAL LOCATION
  const handleLocationSave = () => {
    const trimmedLocation = location.trim()

    if (!trimmedLocation) return

    setSavedLocation(trimmedLocation)
  }

  // SEND MESSAGE
  const sendMessage = async (messageText?: string) => {
    const trimmedMessage = (messageText ?? input).trim()

    if (!trimmedMessage) return

    const userMessage: Message = {
      role: 'user',
      text: trimmedMessage,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')

    try {
      const data = await sendChatMessage(trimmedMessage)

      const assistantMessage: Message = {
        role: 'assistant',
        text: data.reply,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error('Chat API Error:', error)

      const errorMessage: Message = {
        role: 'assistant',
        text: 'Sorry! Something went wrong. Please try again.',
      }

      setMessages((prev) => [...prev, errorMessage])
    }
  }

  // SAVE CURRENT CHAT AND START NEW CHAT
  const newChat = () => {
    if (messages.length > 0) {
      const newSavedChat: Chat = {
        id: Date.now(),
        title:
          messages.find((message) => message.role === 'user')?.text ||
          'New Chat',
        messages: messages,
      }

      setChatHistory((previous) => [
        newSavedChat,
        ...previous.filter((chat) => chat.id !== newSavedChat.id),
      ])
    }

    setMessages([])
    setInput('')
    setSidebarOpen(false)
  }

  // OPEN PREVIOUS CHAT
  const openChat = (chat: Chat) => {
    setMessages(chat.messages)
    setInput('')
    setSidebarOpen(false)
  }

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>

        <div className="sidebar-top">
          <div className="brand">
            <img
              src="/flyoo-logo.png"
              alt="FLYOO Logo"
              className="brand-logo"
            />
          </div>

          <button
            className="icon-button close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        <button className="new-chat-button" onClick={newChat}>
          <span>＋</span> New chat
        </button>

        <div className="sidebar-menu">

          <p className="menu-label">WORKSPACE</p>

          <button className="menu-item active">
            <span>✧</span> AI Assistant
          </button>

          <button className="menu-item">
            <span>⌕</span> Explore stores
          </button>

          <button className="menu-item">
            <span>▦</span> Categories
          </button>

          <button className="menu-item">
            <span>♡</span> Saved products
          </button>

          <p className="menu-label recent-label">
            RECENT CHATS
          </p>

          {chatHistory.length > 0 ? (
            chatHistory.map((chat) => (
              <button
                className="recent-chat"
                key={chat.id}
                onClick={() => openChat(chat)}
              >
                {chat.title.length > 25
                  ? chat.title.substring(0, 25) + '...'
                  : chat.title}
              </button>
            ))
          ) : (
            <p className="empty-history">
              Your conversations will appear here.
            </p>
          )}

        </div>

        <div className="sidebar-bottom">
          <div className="profile">

            <div className="avatar">F</div>

            <div>
              <h4>FLYOO User</h4>
              <p>Personal account</p>
            </div>

            <span className="profile-more">•••</span>

          </div>
        </div>

      </aside>

      {/* MAIN AREA */}
      <main className="main-content">

        <header className="topbar">

          <button
            className="icon-button menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <div className="topbar-title">
            FLYOO <span>AI</span>
          </div>

          <button className="share-button">
            Share ↗
          </button>

        </header>

        {messages.length === 0 ? (

          /* WELCOME SCREEN */

          <section className="welcome-screen">

            <div className="welcome-content">

              <div className="welcome-icon">✦</div>

              <p className="welcome-subtitle">
                YOUR PERSONAL SHOPPING ASSISTANT
              </p>

              <h1>
                What can I help
                <br />
                <span>you shop today?</span>
              </h1>

              <p className="welcome-description">
                Discover local stores, find everyday essentials and
                make smarter shopping decisions with AI.
              </p>

              {/* LOCATION ENTRY */}

              <div className="location-section">

                <label htmlFor="location-input">
                  📍 Your shopping location
                </label>

                <div className="location-input-wrapper">

                  <input
                    id="location-input"
                    type="text"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        handleLocationSave()
                      }
                    }}
                    placeholder="Enter your city, area or address..."
                  />

                  <button
                    type="button"
                    onClick={handleLocationSave}
                    disabled={!location.trim()}
                  >
                    Set Location
                  </button>

                </div>

                {savedLocation && (
                  <p className="selected-location">
                    ✓ Selected location: {savedLocation}
                  </p>
                )}

                <p className="location-hint">
                  You can manually enter your delivery address.
                </p>

              </div>

              {/* CHAT INPUT */}

              <form
                className="prompt-box"
                onSubmit={(event) => {
                  event.preventDefault()
                  sendMessage()
                }}
              >

                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault()
                      sendMessage()
                    }
                  }}
                  placeholder="Ask FLYOO anything about shopping..."
                  rows={2}
                />

                <div className="prompt-bottom">

                  <div className="prompt-tools">
                    <span>✦</span>
                    <span>AI Shopping Assistant</span>
                  </div>

                  <button
                    type="submit"
                    className="send-button"
                    disabled={!input.trim()}
                  >
                    ↑
                  </button>

                </div>

              </form>

              {/* SHOPPING SUGGESTIONS */}

              <div className="suggestions">

                <p>TRY ASKING</p>

                <div className="suggestion-grid">

                  {suggestions.map((item) => (
                    <button
                      className="suggestion-card"
                      key={item.title}
                      type="button"
                      onClick={() => sendMessage(item.prompt)}
                    >
                      <span className="suggestion-icon">
                        {item.icon}
                      </span>

                      <span>{item.title}</span>

                      <span className="suggestion-arrow">
                        ↗
                      </span>
                    </button>
                  ))}

                </div>
              </div>

            </div>

          </section>

        ) : (

          /* CHAT SCREEN */

          <section className="chat-screen">

            <div className="messages-container">

              {messages.map((message, index) => (
                <div
                  className={`message-row ${message.role}`}
                  key={index}
                >

                  {message.role === 'assistant' && (
                    <div className="message-avatar">
                      ✦
                    </div>
                  )}

                  <div className="message-bubble">
                    {message.text}
                  </div>

                </div>
              ))}

              <div ref={messagesEndRef} />

            </div>

            {/* CHAT INPUT */}

            <form
              className="chat-prompt"
              onSubmit={(event) => {
                event.preventDefault()
                sendMessage()
              }}
            >

              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault()
                    sendMessage()
                  }
                }}
                placeholder="Message FLYOO..."
                rows={2}
              />

              <button
                type="submit"
                className="send-button"
                disabled={!input.trim()}
              >
                ↑
              </button>

            </form>

            <p className="chat-disclaimer">
              FLYOO AI can make mistakes. Verify product details before ordering.
            </p>

          </section>

        )}

        {/* BACKEND CONNECTION STATUS */}

        <div className={`backend-status ${backendStatus.toLowerCase()}`}>
          Backend: {backendStatus}
        </div>

      </main>

    </div>
  )
}

export default App