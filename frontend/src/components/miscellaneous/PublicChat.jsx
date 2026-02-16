import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import ChatBox from '../ChatBox'

const PublicChat = () => {
  const [groupName, setGroupName] = useState('')
  const [userQuery, setUserQuery] = useState('')

  // Replace with real API results
  const userResults = []

  return (
    <div className="flex w-full h-screen overflow-hidden">

      {/* ── Left Panel — w-full on mobile, 35% on lg ── */}
      <div className="flex flex-col h-screen bg-white border-r border-gray-200 flex-shrink-0 w-full lg:w-[29%]">

        {/* Header */}
        <div className="px-5 py-5 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-gray-800">Create Group Chat</h2>
              <p className="text-xs text-gray-400 mt-0.5">Name your group then add members</p>
            </div>
            <Link
              to="/chats"
              className="flex items-center gap-1.5 text-xs bg-teal-500 hover:bg-teal-600 text-white px-3 py-1.5 rounded-lg transition font-medium flex-shrink-0"
            >
              Go to Chats
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="flex flex-col flex-1 overflow-hidden">

          {/* ── Section 1: Group Name ── */}
          <div className="px-5 py-4 border-b border-gray-100">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Group Name
            </label>
            <div className={`flex items-center gap-2 rounded-xl px-4 py-2.5 border-2 transition
              ${groupName ? 'border-teal-400 bg-teal-50/50' : 'border-gray-200 bg-gray-50 focus-within:border-teal-300'}`}>
              <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <input
                type="text"
                value={groupName}
                onChange={e => setGroupName(e.target.value)}
                placeholder="e.g. RoadSide Coders..."
                className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder-gray-400"
              />
              {groupName && (
                <button onClick={() => setGroupName('')} className="text-gray-400 hover:text-gray-600 text-xs">✕</button>
              )}
            </div>
            <p className={`text-[10px] mt-1 text-right transition ${groupName.length > 30 ? 'text-rose-400' : 'text-gray-400'}`}>
              {groupName.length}/40
            </p>
          </div>

          {/* ── Section 2: Search Users ── */}
          <div className="px-5 pt-4 pb-2">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Add Members
            </label>
            <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-teal-300 transition">
              <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={userQuery}
                onChange={e => setUserQuery(e.target.value)}
                placeholder="Search by name or email..."
                className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder-gray-400"
              />
              {userQuery && (
                <button onClick={() => setUserQuery('')} className="text-gray-400 hover:text-gray-600 text-xs">✕</button>
              )}
            </div>
          </div>

          {/* ── User Results ── */}
          <div className="flex-1 overflow-y-auto px-3 py-2">

            {/* Idle */}
            {!userQuery.trim() && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-2">
                <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center">
                  <svg className="w-7 h-7 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="text-xs font-medium text-gray-400">Search to add members</p>
              </div>
            )}

            {/* Loading skeleton */}
            {/* {userQuery.trim() && loading && (
              <div className="space-y-1">
                {[1,2,3].map(i => (
                  <div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-xl animate-pulse">
                    <div className="w-9 h-9 rounded-full bg-gray-200 flex-shrink-0" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-2.5 bg-gray-200 rounded-full w-2/3" />
                      <div className="h-2 bg-gray-100 rounded-full w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            )} */}

            {/* Results */}
            {userQuery.trim() && userResults.length > 0 && (
              <div className="space-y-1">
                {userResults.map(user => (
                  <div key={user._id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-teal-50 cursor-pointer transition group">
                    <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                      {user.name?.[0]?.toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{user.name}</p>
                      <p className="text-xs text-gray-400 truncate">{user.email}</p>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition text-xs bg-teal-500 hover:bg-teal-600 text-white px-2.5 py-1 rounded-lg flex-shrink-0">
                      Add
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* No results */}
            {userQuery.trim() && userResults.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-2">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-xs font-medium text-gray-400">No users found</p>
              </div>
            )}

          </div>

          {/* ── Create Button ── */}
          <div className="px-5 py-4 border-t border-gray-100">
            <Link to="/chats">
              <button
                disabled={!groupName.trim()}
                className={`w-full py-2.5 rounded-xl text-sm font-semibold transition
                  ${groupName.trim()
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white hover:shadow-md hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
              >
                Create Group
              </button>
            </Link>
          </div>

        </div>
      </div>

      {/* ── Right: ChatBox — hidden on mobile, visible on lg ── */}
      <div className="hidden lg:flex flex-1 h-screen">
        <ChatBox />
      </div>

    </div>
  )
}

export default PublicChat