import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import ChatBox from '../ChatBox'

const PrivateChat = () => {
  const [query, setQuery] = useState('')

  // Replace with real API results
  const results = []

  return (
    <div className="flex w-full h-screen overflow-hidden">

      {/* ── Left: User Search — w-full on mobile, 35% on lg ── */}
      <div className="flex flex-col h-screen bg-white border-r border-gray-200 flex-shrink-0 w-full lg:w-[29%]">

        {/* Header */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-gray-800">Find Someone</h2>
            <Link
              to="/chats"
              className="flex items-center gap-1.5 text-xs bg-teal-500 hover:bg-teal-600 text-white px-3 py-1.5 rounded-lg transition font-medium"
            >
              Go to Chats
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
          <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-teal-300 transition">
            <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              autoFocus
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by name or email..."
              className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder-gray-400"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600 text-xs leading-none">✕</button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto px-2 py-2">

          {/* Idle */}
          {!query.trim() && (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3">
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500">Search for a user</p>
                <p className="text-xs text-gray-400 mt-1">Type a name or email above</p>
              </div>
            </div>
          )}

          {/* Loading skeleton */}
          {/* {query.trim() && loading && (
            <div className="space-y-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-3 px-3 py-3 rounded-xl animate-pulse">
                  <div className="w-11 h-11 rounded-full bg-gray-200 flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gray-200 rounded-full w-2/3" />
                    <div className="h-2.5 bg-gray-100 rounded-full w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          )} */}

          {/* Results list */}
          {query.trim() && results.length > 0 && (
            <div className="space-y-1">
              <p className="text-[10px] text-gray-400 uppercase font-semibold tracking-wide px-3 mb-2">
                {results.length} result{results.length !== 1 ? 's' : ''} found
              </p>
              {results.map(user => (
                <div key={user._id} className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-teal-50 cursor-pointer transition group">
                  <div className="w-11 h-11 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{user.name}</p>
                    <p className="text-xs text-gray-400 truncate">{user.email}</p>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition text-xs bg-teal-500 hover:bg-teal-600 text-white px-3 py-1.5 rounded-lg flex-shrink-0">
                    Chat
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* No results */}
          {query.trim() && results.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500">No users found</p>
                <p className="text-xs text-gray-400 mt-1">Try a different name or email</p>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ── Right: ChatBox — hidden on mobile, visible on lg ── */}
      <div className="hidden lg:flex flex-1 h-screen">
        <ChatBox />
      </div>

    </div>
  )
}

export default PrivateChat