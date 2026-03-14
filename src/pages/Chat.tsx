import { Search, Send, Image as ImageIcon, Phone, MoreVertical, ChevronLeft, MessageSquare } from 'lucide-react';
import { User as FirebaseUser } from 'firebase/auth';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

interface ChatProps {
  user: FirebaseUser | null;
  onAuthClick: () => void;
}

const MOCK_CHATS = [
  { id: 'c1', name: 'Apple Angola', lastMsg: 'O seu pedido já foi enviado.', time: '14:20', unread: 2, avatar: 'https://ui-avatars.com/api/?name=Apple+Angola&background=D4AF37&color=000' },
  { id: 'c2', name: 'Sneaker Head', lastMsg: 'Temos o tamanho 42 disponível.', time: 'Ontem', unread: 0, avatar: 'https://ui-avatars.com/api/?name=Sneaker+Head&background=000&color=fff' },
  { id: 'c3', name: 'Game Zone', lastMsg: 'A garantia é de 1 ano.', time: 'Segunda', unread: 0, avatar: 'https://ui-avatars.com/api/?name=Game+Zone&background=D4AF37&color=000' },
];

const MOCK_MESSAGES = [
  { id: 'm1', text: 'Olá, ainda tem o iPhone 15 Pro Max em stock?', sender: 'me', time: '14:15' },
  { id: 'm2', text: 'Olá! Sim, temos 3 unidades disponíveis em titânio natural.', sender: 'them', time: '14:18' },
  { id: 'm3', text: 'O seu pedido já foi enviado.', sender: 'them', time: '14:20' },
];

export default function Chat({ user, onAuthClick }: ChatProps) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [msg, setMsg] = useState('');

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-6">
        <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center">
          <Send className="w-12 h-12 text-neutral-300" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-black">Suas Mensagens</h2>
          <p className="text-neutral-400 text-sm">Entre para conversar com vendedores e compradores.</p>
        </div>
        <button
          onClick={onAuthClick}
          className="bg-[#D4AF37] text-black px-12 py-3 rounded-full font-bold hover:bg-black hover:text-white transition-all shadow-lg"
        >
          Entrar no Chat
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-10rem)] bg-white rounded-[2rem] shadow-xl border border-neutral-100 overflow-hidden flex">
      {/* Chat List */}
      <div className={`w-full md:w-80 border-r border-neutral-100 flex flex-col ${id ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-6 border-b border-neutral-100">
          <h2 className="text-2xl font-black text-black mb-4">Mensagens</h2>
          <div className="relative">
            <input
              type="text"
              placeholder="Pesquisar conversas..."
              className="w-full bg-neutral-50 border-none rounded-2xl py-2 px-10 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-none"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-300" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {MOCK_CHATS.map((chat) => (
            <div
              key={chat.id}
              onClick={() => navigate(`/chat/${chat.id}`)}
              className={`p-4 flex items-center gap-4 cursor-pointer hover:bg-neutral-50 transition-colors ${id === chat.id ? 'bg-neutral-50 border-r-4 border-[#D4AF37]' : ''}`}
            >
              <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                <img src={chat.avatar} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-sm text-black truncate">{chat.name}</h4>
                  <span className="text-[10px] text-neutral-400 font-bold">{chat.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-neutral-500 truncate">{chat.lastMsg}</p>
                  {chat.unread > 0 && (
                    <span className="bg-[#D4AF37] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className={`flex-1 flex flex-col bg-neutral-50 ${!id ? 'hidden md:flex items-center justify-center' : 'flex'}`}>
        {id ? (
          <>
            {/* Chat Header */}
            <div className="p-4 bg-white border-b border-neutral-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button onClick={() => navigate('/chat')} className="md:hidden p-2">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <img src={MOCK_CHATS.find(c => c.id === id)?.avatar} alt="" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">{MOCK_CHATS.find(c => c.id === id)?.name}</h4>
                  <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
                  <Phone className="w-5 h-5 text-neutral-400" />
                </button>
                <button className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
                  <MoreVertical className="w-5 h-5 text-neutral-400" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {MOCK_MESSAGES.map((m) => (
                <div key={m.id} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${m.sender === 'me' ? 'bg-black text-white rounded-tr-none' : 'bg-white text-black rounded-tl-none shadow-sm'}`}>
                    <p>{m.text}</p>
                    <p className={`text-[8px] mt-1 font-bold uppercase ${m.sender === 'me' ? 'text-white/40' : 'text-neutral-400'}`}>{m.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-neutral-100">
              <div className="flex items-center gap-3">
                <button className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
                  <ImageIcon className="w-6 h-6 text-neutral-400" />
                </button>
                <input
                  type="text"
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Escreva uma mensagem..."
                  className="flex-1 bg-neutral-50 border-none rounded-2xl py-3 px-4 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-none"
                />
                <button className={`p-3 rounded-2xl transition-all ${msg ? 'bg-[#D4AF37] text-black shadow-lg scale-105' : 'bg-neutral-100 text-neutral-300'}`}>
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto">
              <MessageSquare className="w-10 h-10 text-neutral-200" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-black">Selecione uma conversa</h3>
              <p className="text-neutral-400 text-sm">Escolha um chat para começar a negociar.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
