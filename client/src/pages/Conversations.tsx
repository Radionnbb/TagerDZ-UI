import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Menu, X, Send, Search } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

const conversations = [
  { id: 1, name: 'أحمد محمد', lastMessage: 'هل المنتج متوفر؟', time: '2 دقيقة', unread: 2 },
  { id: 2, name: 'فاطمة علي', lastMessage: 'شكراً على الشحنة السريعة', time: '1 ساعة', unread: 0 },
  { id: 3, name: 'محمود حسن', lastMessage: 'ما هي طرق الدفع المتاحة؟', time: '3 ساعات', unread: 1 },
];

const messages = [
  { id: 1, sender: 'أحمد محمد', text: 'السلام عليكم، هل المنتج متوفر؟', time: '14:30', isMe: false },
  { id: 2, sender: 'أنت', text: 'وعليكم السلام، نعم المنتج متوفر', time: '14:32', isMe: true },
  { id: 3, sender: 'أحمد محمد', text: 'ممتاز، كم سعر الشحن؟', time: '14:33', isMe: false },
];

export default function Conversations() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedConversation, setSelectedConversation] = useState(1);
  const [messageText, setMessageText] = useState('');

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <h1 className="text-2xl font-bold text-gray-900">المحادثات</h1>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-full md:w-80 border-l border-gray-200 bg-white/50 overflow-y-auto">
            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث عن محادثة..."
                  className="w-full pr-10 h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                {conversations.map(conv => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv.id)}
                    className={`w-full text-right p-3 rounded-lg transition-all ${selectedConversation === conv.id ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white' : 'hover:bg-gray-100'}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-bold text-sm">{conv.name}</h3>
                        <p className={`text-xs truncate ${selectedConversation === conv.id ? 'text-white/80' : 'text-gray-600'}`}>
                          {conv.lastMessage}
                        </p>
                      </div>
                      <div className="text-xs ml-2">
                        {conv.unread > 0 && (
                          <span className="inline-block bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                            {conv.unread}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className={`text-xs mt-1 ${selectedConversation === conv.id ? 'text-white/70' : 'text-gray-500'}`}>
                      {conv.time}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:flex flex-1 flex-col">
            <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200 px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">
                {conversations.find(c => c.id === selectedConversation)?.name}
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.isMe ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-xs px-4 py-2 rounded-lg ${msg.isMe ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white' : 'bg-gray-200 text-gray-900'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.isMe ? 'text-white/70' : 'text-gray-600'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/80 backdrop-blur-xl border-t border-gray-200 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="اكتب رسالتك..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="flex-1 h-10 px-4 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                />
                <Button className="h-10 px-4 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center gap-2">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
