import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const NewChat = () => {
  const [selected, setSelected] = useState(null) // null | "dm" | "group"

  const chatRoute =
    selected === "group"
      ? "/public-chat"
      : selected === "dm"
      ? "/private-chat"
      : "#"

  return (
    <div className="flex w-full h-screen overflow-hidden">

      {/* ── Left Panel — w-full on mobile, 35% on lg ── */}
      <div className="flex flex-col h-screen bg-white border-r border-gray-200 flex-shrink-0 w-full lg:w-[29%]">

        {/* Header */}
        <div className="px-5 py-5 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-800">New Chat</h2>
          <p className="text-xs text-gray-400 mt-0.5">Choose how you want to connect</p>
        </div>

        {/* Options */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">

          {/* 1-on-1 */}
          <button
            onClick={() => setSelected("dm")}
            className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl border-2 transition text-left
              ${selected === "dm"
                ? "border-teal-500 bg-teal-50"
                : "border-gray-100 bg-gray-50 hover:border-teal-200 hover:bg-teal-50/50"
              }`}
          >
            <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition
              ${selected === "dm" ? "bg-teal-500" : "bg-gray-200"}`}>
              <svg className={`w-5 h-5 ${selected === "dm" ? "text-white" : "text-gray-500"}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className={`font-bold text-sm ${selected === "dm" ? "text-teal-700" : "text-gray-800"}`}>
                One-on-One Chat
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Private conversation with a single person</p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition
              ${selected === "dm" ? "border-teal-500" : "border-gray-300"}`}>
              {selected === "dm" && <div className="w-2.5 h-2.5 rounded-full bg-teal-500" />}
            </div>
          </button>

          {/* Group */}
          <button
            onClick={() => setSelected("group")}
            className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl border-2 transition text-left
              ${selected === "group"
                ? "border-teal-500 bg-teal-50"
                : "border-gray-100 bg-gray-50 hover:border-teal-200 hover:bg-teal-50/50"
              }`}
          >
            <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition
              ${selected === "group" ? "bg-teal-500" : "bg-gray-200"}`}>
              <svg className={`w-5 h-5 ${selected === "group" ? "text-white" : "text-gray-500"}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className={`font-bold text-sm ${selected === "group" ? "text-teal-700" : "text-gray-800"}`}>
                Group Chat
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Chat with multiple people at once</p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition
              ${selected === "group" ? "border-teal-500" : "border-gray-300"}`}>
              {selected === "group" && <div className="w-2.5 h-2.5 rounded-full bg-teal-500" />}
            </div>
          </button>

        </div>

        {/* Footer buttons */}
        <div className="px-4 py-4 border-t border-gray-100 flex gap-3">
          <Link
            to="/chats"
            className="flex-1 text-center py-2.5 rounded-xl border border-gray-200 text-sm text-gray-500 hover:bg-gray-50 transition font-medium"
          >
            Cancel
          </Link>
          {selected ? (
            <Link
              to={chatRoute}
              className="flex-1 text-center py-2.5 rounded-xl text-sm font-semibold text-white
                bg-gradient-to-r from-teal-500 to-cyan-500
                hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition"
            >
              Continue →
            </Link>
          ) : (
            <div className="flex-1 text-center py-2.5 rounded-xl text-sm font-semibold bg-gray-100 text-gray-400 cursor-not-allowed select-none">
              Continue →
            </div>
          )}
        </div>

      </div>

      {/* ── Right Panel — hidden on mobile, visible on lg ── */}
      <div className="hidden lg:flex flex-1 h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div>
            <p className="text-gray-600 font-semibold text-base">Select a chat type</p>
            <p className="text-gray-400 text-sm mt-1">Choose One-on-One or Group to get started</p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default NewChat