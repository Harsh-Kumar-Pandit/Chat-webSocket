import React, { useState } from 'react'
import { ChatState } from '../context/ChatProvider'
import { Link } from 'react-router-dom';

const MyChats = () => {
  const { user, chats, setSelectedChat, selectedChat } = ChatState();
  const [search, setSearch] = useState("");

  const filteredChats = chats?.filter((chat) =>
    chat.chatName?.toLowerCase().includes(search.toLowerCase())
  );

  const getSender = (loggedUser, users) => {
    return users[0]?._id === loggedUser?._id ? users[1] : users[0];
  };

  return (
    <div className="flex flex-col h-screen bg-white border-r border-gray-200 w-full lg:w-[40%]">
      
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">My Chats</h2>
        <Link to="/new-chat">
          <button className="flex items-center gap-1 text-sm bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1.5 rounded-lg transition">
            + New Chat
          </button>
        </Link>
      </div>

      {/* Search */}
      <div className="px-4 py-3">
        <input
          type="text"
          placeholder="Search chats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 text-sm bg-gray-100 rounded-full outline-none focus:ring-2 focus:ring-indigo-300 transition"
        />
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto px-2">
        {filteredChats && filteredChats.length > 0 ? (
          filteredChats.map((chat) => {
            const sender = !chat.isGroupChat ? getSender(user, chat.users) : null;
            const isSelected = selectedChat?._id === chat._id;

            return (
              <div
                key={chat._id}
                onClick={() => setSelectedChat(chat)}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition mb-1 ${
                  isSelected
                    ? "bg-indigo-500 text-white"
                    : "hover:bg-gray-100 text-gray-800"
                }`}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white font-semibold text-sm ${
                    isSelected ? "bg-indigo-300" : "bg-indigo-400"
                  }`}>
                    {chat.isGroupChat
                      ? chat.chatName?.[0]?.toUpperCase()
                      : sender?.name?.[0]?.toUpperCase()}
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></span>
                </div>

                {/* Chat Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className={`font-semibold text-sm truncate ${isSelected ? "text-white" : "text-gray-800"}`}>
                      {chat.isGroupChat ? chat.chatName : sender?.name}
                    </p>
                    <span className={`text-xs flex-shrink-0 ml-1 ${isSelected ? "text-indigo-100" : "text-gray-400"}`}>
                      12:30
                    </span>
                  </div>
                  <p className={`text-xs truncate mt-0.5 ${isSelected ? "text-indigo-100" : "text-gray-400"}`}>
                    {chat.latestMessage?.content || "Start a conversation..."}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center py-10">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-3">
              <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <p className="text-sm font-medium text-gray-500">No chats yet</p>
            <p className="text-xs text-gray-400 mt-1">Start a new conversation</p>
          </div>
        )}
      </div>

{/* Logged in user footer */}
      <div className="px-4 py-3 border-t border-gray-100 flex items-center gap-3">

        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
          {user?.name?.[0]?.toUpperCase()}
        </div>

        {/* Name only */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-800 truncate">{user?.name}</p>
        </div>

        {/* Online dot */}
        <span className="w-2.5 h-2.5 bg-green-400 rounded-full flex-shrink-0"></span>

        {/* Logout */}
        <button
          onClick={() => {
            // TODO: clear localStorage and navigate to /login
            localStorage.removeItem("userInfo")
          }}
          className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-rose-50 hover:text-rose-500 transition flex-shrink-0"
          title="Logout"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>

      </div>
    </div>
  );
};

export default MyChats;