import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShoppingCart, MessageSquare, ChevronLeft, Share2, Heart, ShieldCheck, Truck, Store } from 'lucide-react';
import { useState } from 'react';

const MOCK_PRODUCT = {
  id: '1',
  name: 'iPhone 15 Pro Max - 256GB',
  price: 1250000,
  rating: 4.8,
  ratingCount: 124,
  description: 'O iPhone 15 Pro Max é o primeiro iPhone com design em titânio de qualidade aeroespacial, a mesma liga usada em naves espaciais para missões em Marte. O titânio tem uma das melhores relações resistência-peso de qualquer metal, tornando estes os nossos modelos Pro mais leves de sempre. Vai notar a diferença no momento em que pegar num.',
  images: [
    'https://picsum.photos/seed/iphone1/800/800',
    'https://picsum.photos/seed/iphone2/800/800',
    'https://picsum.photos/seed/iphone3/800/800'
  ],
  category: 'Electrónicos',
  subcategory: 'Smartphones',
  seller: {
    id: 's1',
    name: 'Apple Angola',
    rating: 4.9,
    joined: '2023',
    verified: true
  },
  stock: 5
};

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="pb-24">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-white rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-white rounded-full transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`p-2 hover:bg-white rounded-full transition-colors ${isFavorite ? 'text-red-500' : ''}`}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="space-y-4">
          <motion.div
            layoutId={`product-img-${id}`}
            className="aspect-square rounded-3xl overflow-hidden bg-white shadow-sm"
          >
            <img
              src={MOCK_PRODUCT.images[activeImage]}
              alt={MOCK_PRODUCT.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {MOCK_PRODUCT.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-[#D4AF37]' : 'border-transparent'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase tracking-widest">
              <span>{MOCK_PRODUCT.category}</span>
              <span className="text-neutral-300">•</span>
              <span>{MOCK_PRODUCT.subcategory}</span>
            </div>
            <h1 className="text-3xl font-black text-black leading-tight">{MOCK_PRODUCT.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-sm font-bold">
                <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                {MOCK_PRODUCT.rating}
                <span className="text-neutral-400 font-medium">({MOCK_PRODUCT.ratingCount} avaliações)</span>
              </div>
              <div className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded">Em Stock</div>
            </div>
          </div>

          <div className="text-4xl font-black text-[#D4AF37]">
            {MOCK_PRODUCT.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
          </div>

          <div className="p-4 bg-white rounded-2xl border border-neutral-100 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center overflow-hidden">
                  <img src={`https://ui-avatars.com/api/?name=${MOCK_PRODUCT.seller.name}&background=D4AF37&color=000`} alt="" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="font-bold text-sm">{MOCK_PRODUCT.seller.name}</h3>
                    {MOCK_PRODUCT.seller.verified && <ShieldCheck className="w-4 h-4 text-blue-500 fill-blue-500 text-white" />}
                  </div>
                  <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Vendedor desde {MOCK_PRODUCT.seller.joined}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-xs font-bold justify-end">
                  <Star className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
                  {MOCK_PRODUCT.seller.rating}
                </div>
                <button className="text-[10px] font-bold text-[#D4AF37] hover:underline">Ver Perfil</button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-black uppercase tracking-widest text-xs">Descrição</h3>
            <p className="text-neutral-600 text-sm leading-relaxed">{MOCK_PRODUCT.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-neutral-50 rounded-xl">
              <Truck className="w-5 h-5 text-[#D4AF37]" />
              <div className="text-[10px]">
                <p className="font-bold text-black">Entrega Rápida</p>
                <p className="text-neutral-400">Em Luanda 24-48h</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-neutral-50 rounded-xl">
              <Store className="w-5 h-5 text-[#D4AF37]" />
              <div className="text-[10px]">
                <p className="font-bold text-black">Levantamento</p>
                <p className="text-neutral-400">Disponível em loja</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-lg border-t border-neutral-100 md:relative md:bg-transparent md:border-none md:p-0 md:mt-8 z-40">
        <div className="max-w-7xl mx-auto flex gap-4">
          <button className="flex-1 bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all shadow-lg">
            <ShoppingCart className="w-5 h-5" />
            Adicionar ao Carrinho
          </button>
          <button className="flex-1 bg-[#D4AF37] text-black py-4 rounded-2xl font-bold hover:bg-white transition-all shadow-lg">
            Comprar Agora
          </button>
          <button className="p-4 bg-neutral-100 text-black rounded-2xl hover:bg-neutral-200 transition-all">
            <MessageSquare className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
