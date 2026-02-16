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
const Bubble = ({ msg, isMe, isGroup }) => (
  <div className={`flex items-end gap-2 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
    {!isMe && <Avatar letter={msg.sender?.name?.[0]} size="sm" />}
    <div className={`max-w-[60%] flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
      {isGroup && !isMe && (
        <span className="text-[10px] text-gray-400 mb-1 ml-1">{msg.sender?.name}</span>
      )}
      <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm
        ${isMe
          ? 'bg-gradient-to-br from-teal-500 to-cyan-400 text-white rounded-br-sm'
          : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'
        }`}>
        {msg.content}
      </div>
      <span className="text-[10px] text-gray-400 mt-1 mx-1">{msg.time}</span>
    </div>
  </div>
)

// ── Main ChatBoxGrp ────────────────────────────────────────────────────────────
const ChatBoxGrp = () => {
  const [messages,     setMessages]     = useState([])
  const [inputText,    setInputText]    = useState('')
  const [searchQuery,  setSearchQuery]  = useState('')
  const [showSearch,   setShowSearch]   = useState(false)
  const [showProfile,  setShowProfile]  = useState(false)
  const [isRenaming,   setIsRenaming]   = useState(false)
  const [newName,      setNewName]      = useState('')
  const [addQuery,     setAddQuery]     = useState('')

  // Replace with real ChatState data
  const user         = null
  const selectedChat = null
  const isAdmin      = true  // replace with: selectedChat?.groupAdmin?._id === user?._id
  const groupName    = selectedChat?.chatName || 'RoadSide Coder Fam ⭐'
  const members      = selectedChat?.users    || []

  const filteredMessages = searchQuery.trim()
    ? messages.filter(m => m.content?.toLowerCase().includes(searchQuery.toLowerCase()))
    : messages

  const sendMessage = () => {
    if (!inputText.trim()) return
    // TODO: POST /api/message { content: inputText, chatId: selectedChat._id }
    setInputText('')
  }

  const handleRename = () => {
    if (!newName.trim()) return
    // TODO: PUT /api/chat/rename { chatId: selectedChat._id, chatName: newName }
    setIsRenaming(false)
    setNewName('')
  }

  const handleRemoveMember = (member) => {
    // TODO: PUT /api/chat/groupremove { chatId: selectedChat._id, userId: member._id }
  }

  const handleAddMember = () => {
    if (!addQuery.trim()) return
    // TODO: search user then PUT /api/chat/groupadd { chatId: selectedChat._id, userId }
    setAddQuery('')
  }

  const handleLeave = () => {
    // TODO: PUT /api/chat/groupremove { chatId: selectedChat._id, userId: user?._id }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 relative overflow-hidden w-full hidden lg:flex">

      {/* ── Top Bar ── */}
      <div className="flex items-center justify-between px-5 py-3 bg-white border-b border-gray-100 shadow-sm z-20 relative">
        <div className="flex items-center gap-3">
          <Avatar letter={groupName?.[0]} size="md" />
          <div>
            <p className="font-bold text-gray-800 text-sm leading-tight">{groupName}</p>
            <p className="text-xs text-gray-400">{members.length || 0} members</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Search toggle */}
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

          {/* Group info toggle */}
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
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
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

      {/* ── Body ── */}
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
                isGroup
              />
            ))
          )}
        </div>

        {/* ── Inline Group Profile Panel ── */}
        {showProfile && (
          <div className="w-72 flex-shrink-0 border-l border-gray-100 bg-white flex flex-col overflow-hidden">

            {/* Panel Header */}
            <div className="bg-gradient-to-br from-teal-500 to-cyan-400 px-5 pt-8 pb-6 flex flex-col items-center gap-3 relative">
              <button
                onClick={() => setShowProfile(false)}
                className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-sm transition"
              >✕</button>
              <Avatar letter={groupName?.[0]} size="lg" />
              <div className="text-center w-full px-4">
                {isRenaming ? (
                  <div className="flex gap-2 mt-1">
                    <input
                      autoFocus
                      value={newName}
                      onChange={e => setNewName(e.target.value)}
                      placeholder={groupName}
                      className="flex-1 text-xs bg-white/20 text-white placeholder-teal-200 rounded-lg px-3 py-1.5 outline-none border border-white/30 focus:border-white"
                    />
                    <button
                      onClick={handleRename}
                      className="text-xs bg-white text-teal-600 font-semibold px-3 py-1.5 rounded-lg hover:bg-teal-50 transition"
                    >Save</button>
                  </div>
                ) : (
                  <p className="text-white font-bold text-base leading-tight">{groupName}</p>
                )}
                <p className="text-teal-100 text-xs mt-1">{members.length || 0} members</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="px-4 pt-4 pb-2 space-y-2">

              {/* Rename — admin only */}
              {isAdmin && (
                <button
                  onClick={() => { setIsRenaming(r => !r); setNewName('') }}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition border
                    ${isRenaming
                      ? 'bg-teal-50 text-teal-700 border-teal-200'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-teal-50 hover:text-teal-600 hover:border-teal-200'
                    }`}
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  Rename Group
                </button>
              )}

              {/* Leave Group — everyone */}
              <button
                onClick={handleLeave}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium bg-rose-50 text-rose-500 border border-rose-200 hover:bg-rose-100 transition"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Leave Group
              </button>
            </div>

            {/* Divider */}
            <div className="px-4 py-2">
              <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide">
                Members ({members.length || 0})
              </p>
            </div>

            {/* Members List */}
            <div className="flex-1 overflow-y-auto px-3 space-y-1">

              {/* Add member row — admin only */}
              {isAdmin && (
                <div className="flex items-center gap-2 px-3 py-2 mb-1">
                  <input
                    type="text"
                    value={addQuery}
                    onChange={e => setAddQuery(e.target.value)}
                    placeholder="Search to add member..."
                    className="flex-1 text-xs bg-gray-100 rounded-full px-3 py-1.5 outline-none focus:ring-2 focus:ring-teal-300 transition"
                  />
                  <button
                    onClick={handleAddMember}
                    className="flex-shrink-0 w-7 h-7 rounded-full bg-teal-500 hover:bg-teal-600 flex items-center justify-center text-white transition"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              )}

              {/* Member rows */}
              {members.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center gap-2">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <p className="text-xs text-gray-400">No members yet</p>
                </div>
              ) : (
                members.map(member => {
                  const isSelf       = member._id === user?._id
                  const isAdminMember = member._id === selectedChat?.groupAdmin?._id
                  return (
                    <div
                      key={member._id}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-gray-50 transition group"
                    >
                      <Avatar letter={member.name?.[0]} size="sm" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-800 truncate">
                          {member.name}
                          {isSelf && <span className="text-gray-400 font-normal ml-1">(You)</span>}
                        </p>
                        {isAdminMember && (
                          <span className="text-[9px] bg-teal-100 text-teal-700 px-1.5 py-0.5 rounded-full font-medium">
                            Admin
                          </span>
                        )}
                      </div>

                      {/* Remove button — admin only, not self */}
                      {isAdmin && !isSelf && (
                        <button
                          onClick={() => handleRemoveMember(member)}
                          className="opacity-0 group-hover:opacity-100 transition flex-shrink-0 text-[10px] bg-rose-50 text-rose-500 hover:bg-rose-100 px-2 py-1 rounded-lg font-medium"
                        >
                          Remove
                        </button>
                      )}

                      {/* Non-admin hint */}
                      {!isAdmin && !isSelf && (
                        <span className="opacity-0 group-hover:opacity-100 transition text-[9px] text-gray-400 italic flex-shrink-0">
                          Only admin
                        </span>
                      )}
                    </div>
                  )
                })
              )}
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

export default ChatBoxGrp