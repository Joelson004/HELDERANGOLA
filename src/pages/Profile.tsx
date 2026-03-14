import { User, Settings, Package, Heart, MapPin, LogOut, ChevronRight, Shield, Bell, CreditCard } from 'lucide-react';
import { User as FirebaseUser, signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

interface ProfileProps {
  user: FirebaseUser | null;
  onAuthClick: () => void;
}

export default function Profile({ user, onAuthClick }: ProfileProps) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-6">
        <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center">
          <User className="w-12 h-12 text-neutral-300" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-black">Bem-vindo à BISNO</h2>
          <p className="text-neutral-400 text-sm">Entre na sua conta para gerir os seus pedidos.</p>
        </div>
        <button
          onClick={onAuthClick}
          className="bg-[#D4AF37] text-black px-12 py-3 rounded-full font-bold hover:bg-black hover:text-white transition-all shadow-lg"
        >
          Entrar ou Registar
        </button>
      </div>
    );
  }

  const menuItems = [
    { icon: Package, label: 'Meus Pedidos', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: Heart, label: 'Favoritos', color: 'text-red-500', bg: 'bg-red-50' },
    { icon: MapPin, label: 'Endereços de Entrega', color: 'text-green-500', bg: 'bg-green-50' },
    { icon: CreditCard, label: 'Métodos de Pagamento', color: 'text-purple-500', bg: 'bg-purple-50' },
    { icon: Bell, label: 'Notificações', color: 'text-orange-500', bg: 'bg-orange-50' },
    { icon: Shield, label: 'Segurança e Privacidade', color: 'text-neutral-500', bg: 'bg-neutral-50' },
    { icon: Settings, label: 'Definições da Conta', color: 'text-neutral-500', bg: 'bg-neutral-50' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-20">
      {/* Profile Header */}
      <div className="bg-black text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl opacity-20 -mr-16 -mt-16"></div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="w-24 h-24 rounded-full border-4 border-[#D4AF37] p-1">
            {user.photoURL ? (
              <img src={user.photoURL} alt="" className="w-full h-full rounded-full object-cover" />
            ) : (
              <div className="w-full h-full rounded-full bg-[#D4AF37] flex items-center justify-center text-black">
                <User className="w-10 h-10" />
              </div>
            )}
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-black">{user.displayName || 'Utilizador BISNO'}</h2>
            <p className="text-white/60 text-sm">{user.email}</p>
            <div className="pt-2">
              <span className="text-[10px] font-bold bg-[#D4AF37] text-black px-3 py-1 rounded-full uppercase tracking-widest">
                Comprador Bronze
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-neutral-100 text-center">
          <p className="text-xl font-black text-black">12</p>
          <p className="text-[10px] font-bold text-neutral-400 uppercase">Pedidos</p>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-neutral-100 text-center">
          <p className="text-xl font-black text-black">5</p>
          <p className="text-[10px] font-bold text-neutral-400 uppercase">Favoritos</p>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-neutral-100 text-center">
          <p className="text-xl font-black text-black">2</p>
          <p className="text-[10px] font-bold text-neutral-400 uppercase">Cupons</p>
        </div>
      </div>

      {/* Menu List */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-neutral-100 overflow-hidden">
        {menuItems.map((item, idx) => (
          <button
            key={idx}
            className={`w-full flex items-center justify-between p-5 hover:bg-neutral-50 transition-colors ${idx !== menuItems.length - 1 ? 'border-b border-neutral-50' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm text-neutral-700">{item.label}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-neutral-300" />
          </button>
        ))}
      </div>

      <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 p-5 bg-red-50 text-red-500 rounded-[2rem] font-bold hover:bg-red-100 transition-colors"
      >
        <LogOut className="w-5 h-5" />
        Terminar Sessão
      </button>
    </div>
  );
}
