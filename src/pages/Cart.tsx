import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const MOCK_CART_ITEMS = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max - 256GB',
    price: 1250000,
    quantity: 1,
    image: 'https://picsum.photos/seed/iphone/400/400',
    seller: 'Apple Angola'
  },
  {
    id: '2',
    name: 'Nike Air Jordan 1 Retro',
    price: 85000,
    quantity: 2,
    image: 'https://picsum.photos/seed/jordan/400/400',
    seller: 'Sneaker Head'
  }
];

export default function Cart() {
  const navigate = useNavigate();
  const [items, setItems] = useState(MOCK_CART_ITEMS);

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = 5000;
  const total = subtotal + deliveryFee;

  const updateQuantity = (id: string, delta: number) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-6">
        <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center">
          <ShoppingBag className="w-12 h-12 text-neutral-300" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-black">Seu carrinho está vazio</h2>
          <p className="text-neutral-400 text-sm">Parece que ainda não adicionou nada.</p>
        </div>
        <Link to="/" className="bg-[#D4AF37] text-black px-8 py-3 rounded-full font-bold hover:bg-black hover:text-white transition-all">
          Começar a Comprar
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-white rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-3xl font-black text-black">Carrinho</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-3xl shadow-sm border border-neutral-100 flex gap-4">
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-sm text-black line-clamp-1">{item.name}</h3>
                    <button onClick={() => removeItem(item.id)} className="text-neutral-300 hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">{item.seller}</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-black text-[#D4AF37]">
                    {item.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                  </span>
                  <div className="flex items-center gap-3 bg-neutral-50 rounded-xl p-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 hover:bg-white rounded-lg transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 hover:bg-white rounded-lg transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-black text-white p-6 rounded-3xl shadow-xl space-y-6">
            <h3 className="text-xl font-bold border-b border-white/10 pb-4">Resumo</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Subtotal</span>
                <span className="font-bold">{subtotal.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Taxa de entrega</span>
                <span className="font-bold">{deliveryFee.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span>
              </div>
              <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-black text-[#D4AF37]">
                  {total.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                </span>
              </div>
            </div>
            <button className="w-full bg-[#D4AF37] text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white transition-all">
              Finalizar Compra
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-neutral-100">
            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Métodos de Pagamento</p>
            <div className="flex gap-2 opacity-50 grayscale">
              <div className="w-8 h-5 bg-neutral-200 rounded"></div>
              <div className="w-8 h-5 bg-neutral-200 rounded"></div>
              <div className="w-8 h-5 bg-neutral-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
