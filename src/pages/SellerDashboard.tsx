import { Plus, LayoutDashboard, Package, TrendingUp, Users, Settings, ChevronRight, DollarSign, ShoppingBag } from 'lucide-react';
import { User as FirebaseUser } from 'firebase/auth';
import { useState } from 'react';

interface SellerDashboardProps {
  user: FirebaseUser | null;
  onAuthClick: () => void;
}

export default function SellerDashboard({ user, onAuthClick }: SellerDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-6">
        <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center">
          <ShoppingBag className="w-12 h-12 text-neutral-300" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-black">Torne-se um Vendedor</h2>
          <p className="text-neutral-400 text-sm">Comece a vender os seus produtos para milhares de angolanos.</p>
        </div>
        <button
          onClick={onAuthClick}
          className="bg-[#D4AF37] text-black px-12 py-3 rounded-full font-bold hover:bg-black hover:text-white transition-all shadow-lg"
        >
          Criar Conta de Vendedor
        </button>
      </div>
    );
  }

  const stats = [
    { label: 'Vendas Totais', value: '450.000 Kz', icon: DollarSign, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Pedidos', value: '24', icon: Package, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Visualizações', value: '1.2k', icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'Clientes', value: '18', icon: Users, color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-black">Painel do Vendedor</h1>
          <p className="text-neutral-400 text-sm">Gerencie sua loja e acompanhe seu crescimento.</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#D4AF37] hover:text-black transition-all shadow-lg">
          <Plus className="w-5 h-5" />
          Publicar Produto
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-[2rem] shadow-sm border border-neutral-100 space-y-3">
            <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-black">{stat.value}</p>
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-black">Pedidos Recentes</h3>
            <button className="text-xs font-bold text-[#D4AF37] hover:underline">Ver todos</button>
          </div>
          <div className="bg-white rounded-[2rem] shadow-sm border border-neutral-100 overflow-hidden">
            {[1, 2, 3].map((order) => (
              <div key={order} className="p-4 flex items-center justify-between border-b border-neutral-50 last:border-0 hover:bg-neutral-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-neutral-100 overflow-hidden">
                    <img src={`https://picsum.photos/seed/p${order}/100/100`} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Pedido #ORD-2024-00{order}</p>
                    <p className="text-[10px] text-neutral-400 font-bold uppercase">Há 2 horas • Multicaixa Express</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-black text-sm">45.000 Kz</p>
                  <span className="text-[8px] font-bold bg-blue-100 text-blue-600 px-2 py-0.5 rounded uppercase">Pendente</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Store Performance */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-black">Desempenho da Loja</h3>
          <div className="bg-black text-white p-6 rounded-[2rem] shadow-xl space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Avaliação da Loja</p>
                  <p className="text-3xl font-black text-[#D4AF37]">4.9</p>
                </div>
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="w-4 h-4 bg-[#D4AF37] rounded-sm"></div>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase">
                  <span>Taxa de Resposta</span>
                  <span>98%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#D4AF37] w-[98%]"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase">
                  <span>Entregas no Prazo</span>
                  <span>92%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[92%]"></div>
                </div>
              </div>
            </div>
            <button className="w-full bg-white/10 border border-white/20 text-white py-3 rounded-xl text-sm font-bold hover:bg-white/20 transition-all">
              Ver Estatísticas Detalhadas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
