import React from "react";

const Left = () => {
  return (
    <div className="w-full bg-gradient-to-br from-slate-800 to-slate-900 text-white px-10 py-7 flex flex-col justify-between">
      
      <div>
        {/* Logo */}
       <div className="flex items-center gap-3 mb-12">
  <div className="relative w-7 h-7 flex items-center justify-center rounded-lg bg-blue-600/20">
    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
  </div>

  <span className="text-2xl font-bold tracking-wide">
    Link<span className="text-blue-500">Up</span>
  </span>
</div>

        {/* Headline */}
        <h1 className="text-4xl font-bold leading-tight">
          Real-time chat
        </h1>
        <h1 className="text-4xl font-bold text-slate-400 mb-8">
          made simple.
        </h1>

        {/* Features */}
        <ul className="space-y-4 text-slate-300">
          <li className="flex items-center gap-3">
            <span className="text-purple-400">✔</span>
            Instant messaging
          </li>
          <li className="flex items-center gap-3">
            <span className="text-purple-400">✔</span>
            Private & secure chats
          </li>
          <li className="flex items-center gap-3">
            <span className="text-purple-400">✔</span>
            1-to-1 and group conversations
          </li>
        </ul>

{/* Live Chat Preview */}
<div className="relative mt-5">
  {/* Glow */}
  <div className="absolute -inset-1 bg-blue-500/20 blur-xl rounded-lg" />

  <div className="relative bg-slate-800/70 backdrop-blur-md p-4 rounded-lg shadow-xl overflow-hidden">
    
    {/* Message 1 */}
    <div className="mb-3 animate-chat-1">
      <div className="text-xs text-slate-400 mb-1">Alex</div>
      <div className="inline-block bg-slate-700 px-3 py-2 rounded-lg text-sm">
        Hey! Did you reach safely?
      </div>
    </div>

    {/* Message 2 */}
    <div className="mb-3 text-right animate-chat-2">
      <div className="text-xs text-slate-400 mb-1">You</div>
      <div className="inline-block bg-blue-600 px-3 py-2 rounded-lg text-sm">
        Just landed ✈️
      </div>
    </div>

    {/* Typing indicator */}
    <div className="flex items-center gap-2 text-slate-400 text-sm animate-chat-3">
      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150" />
      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-300" />
      <span className="ml-2">typing…</span>
    </div>

  </div>
</div>


      <p className="text-xs text-slate-400 tracking-wide mt-2">
        🔐 Your privacy is our priority
      </p>
    </div>
    </div>
  );
};

export default Left;
