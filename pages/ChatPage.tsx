
import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';

const ChatPage: React.FC = () => {
  const { currentUser, students, messages, sendMessage } = useStore();
  const [activeChatId, setActiveChatId] = useState<string | 'group'>('group');
  const [content, setContent] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const isAdmin = currentUser?.type === 'admin';
  const isGroupMode = activeChatId === 'group';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeChatId]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    if (isGroupMode) {
      sendMessage(null, content, isAdmin, true);
    } else {
      sendMessage(activeChatId as string, content, isAdmin, false);
    }
    setContent('');
  };

  const filteredMessages = messages.filter(m => {
    if (isGroupMode) return m.isGroup;
    return !m.isGroup && m.studentId === activeChatId;
  });

  const activeChatName = isGroupMode 
    ? "Classroom Group" 
    : (students.find(s => s.id === activeChatId)?.name || "Private Chat");

  return (
    // Adjusted height for mobile taskbar compatibility
    <div className="h-[calc(100vh-180px)] md:h-[calc(100vh-140px)] flex flex-col md:flex-row gap-4">
      {/* Sidebar - Chat List */}
      <div className={`${!isAdmin && !isGroupMode ? 'hidden md:flex' : 'flex'} w-full md:w-72 bg-white rounded-xl shadow-sm border border-gray-100 flex-col overflow-hidden shrink-0`}>
        <div className="p-4 border-b font-bold text-gray-700 bg-gray-50 flex items-center justify-between">
          <span>Conversations</span>
          <i className="fas fa-search text-gray-400 text-sm"></i>
        </div>
        
        <div className="flex-grow overflow-y-auto">
          {/* Global Group Chat */}
          <button 
            onClick={() => setActiveChatId('group')}
            className={`w-full text-left p-4 hover:bg-gray-50 transition border-b border-gray-50 flex items-center gap-3 ${isGroupMode ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : ''}`}
          >
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-lg">
              <i className="fas fa-users"></i>
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-gray-800 truncate">Classroom Group</p>
              <p className="text-xs text-emerald-600 font-medium">Public Discussion</p>
            </div>
          </button>

          {/* Individual Chats */}
          {isAdmin ? (
            students.map(s => (
              <button 
                key={s.id}
                onClick={() => setActiveChatId(s.id)}
                className={`w-full text-left p-4 hover:bg-gray-50 transition border-b border-gray-50 last:border-0 flex items-center gap-3 ${activeChatId === s.id ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : ''}`}
              >
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                  {s.name.charAt(0)}
                </div>
                <div className="overflow-hidden">
                  <p className="font-semibold text-gray-800 truncate">{s.name}</p>
                  <p className="text-xs text-gray-400 truncate">Private Channel</p>
                </div>
              </button>
            ))
          ) : (
            <button 
              onClick={() => setActiveChatId(currentUser?.id || 'none')}
              className={`w-full text-left p-4 hover:bg-gray-50 transition border-b border-gray-50 flex items-center gap-3 ${activeChatId === currentUser?.id ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : ''}`}
            >
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                <i className="fas fa-user-tie"></i>
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-gray-800 truncate">Private: Admin</p>
                <p className="text-xs text-indigo-500 font-medium">Chat with Principal</p>
              </div>
            </button>
          )}
        </div>
      </div>

      {/* Message Area */}
      <div className="flex-grow bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden relative">
        <div className={`p-4 border-b flex items-center justify-between ${isGroupMode ? 'bg-emerald-50' : 'bg-gray-50'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${isGroupMode ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white'}`}>
              {isGroupMode ? <i className="fas fa-users text-xs"></i> : activeChatName.charAt(0)}
            </div>
            <div>
              <h2 className="font-bold text-gray-800 leading-none text-sm md:text-base">{activeChatName}</h2>
              <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">{isGroupMode ? 'Global Chat' : 'Private Channel'}</p>
            </div>
          </div>
          <div className="flex gap-4 text-gray-400">
            <i className="fas fa-info-circle cursor-pointer hover:text-indigo-600"></i>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex-grow p-4 overflow-y-auto space-y-4 bg-gray-50/50"
        >
          {filteredMessages.length > 0 ? (
            filteredMessages.map(m => {
              const isMe = isAdmin ? m.fromAdmin : (!m.fromAdmin && m.senderName === currentUser?.name);
              return (
                <div key={m.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  {isGroupMode && !isMe && (
                    <span className="text-[10px] font-bold text-gray-500 mb-1 ml-2">{m.senderName}</span>
                  )}
                  {isGroupMode && isMe && (
                    <span className="text-[10px] font-bold text-indigo-400 mb-1 mr-2">You</span>
                  )}
                  
                  <div className={`max-w-[85%] md:max-w-[70%] p-3 rounded-2xl shadow-sm ${
                    isMe 
                      ? 'bg-indigo-600 text-white rounded-tr-none' 
                      : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'
                  }`}>
                    <p className="text-sm leading-relaxed">{m.content}</p>
                    <p className={`text-[9px] mt-1 text-right ${isMe ? 'text-indigo-200' : 'text-gray-400'}`}>
                      {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400 flex-col gap-4 py-10">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${isGroupMode ? 'bg-emerald-50 text-emerald-200' : 'bg-indigo-50 text-indigo-200'}`}>
                <i className={`fas ${isGroupMode ? 'fa-users' : 'fa-comment-alt'}`}></i>
              </div>
              <p className="text-sm font-medium">Start the conversation</p>
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className="p-3 md:p-4 border-t bg-white flex gap-2 items-center">
          <div className="flex-grow relative">
            <input 
              type="text" 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={isGroupMode ? "Message class..." : "Private message..."}
              className="w-full pl-4 pr-4 py-2 bg-gray-100 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
            />
          </div>
          <button 
            type="submit"
            disabled={!content.trim()}
            className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 transition disabled:opacity-50"
          >
            <i className="fas fa-paper-plane text-sm"></i>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;
