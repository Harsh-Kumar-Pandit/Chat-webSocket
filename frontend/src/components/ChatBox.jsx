import React, { useState } from 'react'

// ── Avatar ─────────────────────────────────────────────────────────────────────
const Avatar = ({ letter, size = 'md', online = false }) => {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-16 h-16 text-xl' }
  const palette = ['bg-teal-500','bg-indigo-500','bg-rose-400','bg-amber-400','bg-sky-500','bg-violet-500']
  const color = palette[(letter?.toUpperCase().charCodeAt(0) || 65) % palette.length]
  return (
    <div className="relative inline-flex flex-shrink-0">
      <div className={`${sizes[size]} ${color} rounded-full flex items-center justify-center text-white font-bold select-none`}>
        {letter?.toUpperCase() || '?'}
      </div>
      {online && (
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />
      )}
    </div>
  )
}

// ── Message Bubble ─────────────────────────────────────────────────────────────
const Bubble = ({ msg, isMe }) => (
  <div className={`flex items-end gap-2 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
    {!isMe && <Avatar letter={msg.senderName?.[0]} size="sm" />}
    <div className={`max-w-[60%] flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
      <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm
        ${isMe
          ? 'bg-gradient-to-br from-teal-500 to-cyan-400 text-white rounded-br-sm'
          : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'
        }`}>
        {msg.text}
      </div>
      <span className="text-[10px] text-gray-400 mt-1 mx-1">{msg.time}</span>
    </div>
  </div>
)

// ── Main ChatBox ───────────────────────────────────────────────────────────────
const ChatBox = () => {
  const [messages,    setMessages]    = useState([])
  const [inputText,   setInputText]   = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch,  setShowSearch]  = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  // Replace with real ChatState data
  const selectedChat = null
  const user         = null
  const otherUser    = { name: 'Guest User', email: 'guest@example.com' }

  const filteredMessages = searchQuery.trim()
    ? messages.filter(m => m.text?.toLowerCase().includes(searchQuery.toLowerCase()))
    : messages

  const sendMessage = () => {
    if (!inputText.trim()) return
    // TODO: POST /api/message { content: inputText, chatId: selectedChat._id }
    setInputText('')
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 relative overflow-hidden w-full hidden lg:flex">

      {/* ── Top Bar ── */}
      <div className="flex items-center justify-between px-5 py-3 bg-white border-b border-gray-100 shadow-sm z-20 relative">
        {/* Left: avatar + name */}
        <div className="flex items-center gap-3">
          <Avatar letter={otherUser?.name?.[0]} size="md" online />
          <div>
            <p className="font-bold text-gray-800 text-sm leading-tight">{otherUser?.name || 'Select a chat'}</p>
            <p className="text-xs text-green-500 font-medium">Online</p>
          </div>
        </div>

        {/* Right: search + profile toggles */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => { setShowSearch(s => !s); setSearchQuery('') }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition border
              ${showSearch
                ? 'bg-teal-500 text-white border-teal-500'
                : 'bg-gray-50 text-gray-500 border-gray-200 hover:bg-teal-50 hover:text-teal-500'
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <button
            onClick={() => setShowProfile(s => !s)}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition border
              ${showProfile
                ? 'bg-teal-500 text-white border-teal-500'
                : 'bg-gray-50 text-gray-500 border-gray-200 hover:bg-teal-50 hover:text-teal-500'
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Search Bar ── */}
      {showSearch && (
        <div className="bg-white border-b border-gray-100 px-5 py-2.5 z-10">
          <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-teal-300 transition">
            <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search in conversation..."
              className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder-gray-400"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600 text-xs">✕</button>
            )}
          </div>
          {searchQuery && (
            <p className="text-[10px] text-gray-400 mt-1.5 px-1">
              {filteredMessages.length} message{filteredMessages.length !== 1 ? 's' : ''} found
            </p>
          )}
        </div>
      )}

      {/* ── Body: messages + optional profile panel side by side ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {filteredMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3">
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="text-sm text-gray-400">
                {showSearch && searchQuery ? 'No messages match your search' : 'No messages yet — say hello! 👋'}
              </p>
            </div>
          ) : (
            filteredMessages.map((msg, i) => (
              <Bubble
                key={msg._id || i}
                msg={msg}
                isMe={msg.sender?._id === user?._id}
              />
            ))
          )}
        </div>

        {/* ── Inline Profile Panel ── */}
        {showProfile && (
          <div className="w-72 flex-shrink-0 border-l border-gray-100 bg-white flex flex-col overflow-hidden">

            {/* Profile Header */}
            <div className="bg-gradient-to-br from-teal-500 to-cyan-400 px-5 pt-8 pb-6 flex flex-col items-center gap-3 relative">
              <button
                onClick={() => setShowProfile(false)}
                className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-sm transition"
              >✕</button>
              <Avatar letter={otherUser?.name?.[0]} size="lg" online />
              <div className="text-center">
                <p className="text-white font-bold text-base leading-tight">{otherUser?.name}</p>
                <p className="text-teal-100 text-xs mt-0.5">Online</p>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">

              {/* Email */}
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide">Email</p>
                  <p className="text-sm text-gray-700 truncate">{otherUser?.email}</p>
                </div>
              </div>

              {/* Member Since */}
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide">Member Since</p>
                  <p className="text-sm text-gray-700">January 2024</p>
                </div>
              </div>

              {/* Shared Media */}
              <div>
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide mb-2">Shared Media</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="aspect-square bg-gray-100 rounded-lg" />
                  ))}
                </div>
              </div>

            </div>

            {/* Block button */}
            <div className="px-4 py-4 border-t border-gray-100">
              <button className="w-full py-2.5 rounded-xl text-sm font-semibold text-rose-500 border border-rose-200 hover:bg-rose-50 transition">
                🚫 Block User
              </button>
            </div>

          </div>
        )}
      </div>

      {/* ── Input Bar ── */}
      <div className="px-4 py-3 bg-white border-t border-gray-100">
        <div className="flex items-center gap-3 bg-gray-50 rounded-2xl px-4 py-2.5 border border-gray-200 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-100 transition">
          <button className="text-gray-400 hover:text-teal-500 transition text-lg leading-none">😊</button>
          <input
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder-gray-400"
          />
          <button className="text-gray-400 hover:text-teal-500 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
          </button>
          <button
            onClick={sendMessage}
            className={`w-9 h-9 rounded-xl flex items-center justify-center text-white transition
              ${inputText.trim()
                ? 'bg-gradient-to-br from-teal-500 to-cyan-400 hover:shadow-md hover:scale-105 active:scale-95'
                : 'bg-gray-200 cursor-not-allowed'
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>

    </div>
  )
}

export default ChatBox