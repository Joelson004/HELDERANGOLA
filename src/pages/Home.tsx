import { motion } from 'motion/react';
import { Smartphone, ShoppingBag, User, Footprints, Headphones, Video, Watch, MoreHorizontal, ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const MOCK_PRODUCTS = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max - 256GB',
    price: 1250000,
    rating: 4.8,
    image: 'https://picsum.photos/seed/iphone/400/400',
    category: 'Electrónicos',
    seller: 'Apple Angola'
  },
  {
    id: '2',
    name: 'Nike Air Jordan 1 Retro',
    price: 85000,
    rating: 4.9,
    image: 'https://picsum.photos/seed/jordan/400/400',
    category: 'Sapatilhas',
    seller: 'Sneaker Head'
  },
  {
    id: '3',
    name: 'PlayStation 5 Slim',
    price: 450000,
    rating: 4.7,
    image: 'https://picsum.photos/seed/ps5/400/400',
    category: 'Electrónicos',
    seller: 'Game Zone'
  },
  {
    id: '4',
    name: 'Vestido de Gala Elegante',
    price: 45000,
    rating: 4.5,
    image: 'https://picsum.photos/seed/dress/400/400',
    category: 'Moda Feminina',
    seller: 'Boutique Luanda'
  },
  {
    id: '5',
    name: 'MacBook Air M2 - 13"',
    price: 950000,
    rating: 4.9,
    image: 'https://picsum.photos/seed/macbook/400/400',
    category: 'Electrónicos',
    seller: 'Apple Angola'
  },
  {
    id: '6',
    name: 'Relógio Luxo Gold Edition',
    price: 120000,
    rating: 4.6,
    image: 'https://picsum.photos/seed/watch/400/400',
    category: 'Acessórios',
    seller: 'Joalharia Luanda'
  },
  {
    id: '7',
    name: 'Câmara Canon EOS R5',
    price: 2100000,
    rating: 4.8,
    image: 'https://picsum.photos/seed/camera/400/400',
    category: 'Electrónicos',
    seller: 'Foto Pro'
  },
  {
    id: '8',
    name: 'Perfume Sauvage Dior',
    price: 75000,
    rating: 4.7,
    image: 'https://picsum.photos/seed/perfume/400/400',
    category: 'Beleza',
    seller: 'Perfumes & Cia'
  }
];

const ICON_MAP: Record<string, any> = {
  Smartphone,
  ShoppingBag,
  User,
  Footprints,
  Headphones,
  Video,
  Watch,
  MoreHorizontal
};

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative h-48 md:h-80 rounded-2xl overflow-hidden bg-black flex items-center px-8">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://picsum.photos/seed/marketplace/1200/600"
            alt="Banner"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-lg">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-white mb-2"
          >
            O Melhor de <span className="text-[#D4AF37]">Angola</span>
          </motion.h2>
          <p className="text-white/80 text-sm md:text-base mb-4">Descubra ofertas incríveis nos seus produtos favoritos.</p>
          <button className="bg-[#D4AF37] text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-white transition-colors">
            Comprar Agora
          </button>
        </div>
      </section>

      {/* Categories Grid */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-black">Categorias</h3>
          <Link to="/categories" className="text-xs font-bold text-[#D4AF37] flex items-center">
            Ver todas <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon];
            return (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] md:text-xs font-medium text-center line-clamp-1">{cat.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-black">Produtos em Destaque</h3>
          <Link to="/products" className="text-xs font-bold text-[#D4AF37] flex items-center">
            Ver mais <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {MOCK_PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100 group"
            >
              <Link to={`/product/${product.id}`}>
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-[10px] font-bold">
                    <Star className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
                    {product.rating}
                  </div>
                </div>
                <div className="p-3 space-y-1">
                  <p className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider">{product.category}</p>
                  <h4 className="text-sm font-bold text-black line-clamp-1">{product.name}</h4>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-sm font-black text-[#D4AF37]">
                      {product.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                    </span>
                    <button className="bg-black text-white p-1.5 rounded-lg hover:bg-[#D4AF37] hover:text-black transition-colors">
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Promotions Section */}
      <section className="bg-[#D4AF37] rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-black space-y-2 text-center md:text-left">
          <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter">Promoções do Dia</h3>
          <p className="text-sm md:text-lg font-medium opacity-80">Até 50% de desconto em electrónicos seleccionados.</p>
          <div className="pt-4">
            <button className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-black transition-all">
              Ver Promoções
            </button>
          </div>
        </div>
        <div className="w-48 h-48 md:w-64 md:h-64 relative">
          <img
            src="https://picsum.photos/seed/promo/400/400"
            alt="Promo"
            className="w-full h-full object-contain drop-shadow-2xl rotate-12"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* New Arrivals */}
      <section className="pb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-black">Novidades</h3>
          <Link to="/new" className="text-xs font-bold text-[#D4AF37] flex items-center">
            Ver tudo <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {MOCK_PRODUCTS.slice().reverse().map((product) => (
            <div
              key={`new-${product.id}`}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100"
            >
              <Link to={`/product/${product.id}`}>
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2 bg-black text-white text-[8px] font-bold px-2 py-1 rounded uppercase tracking-widest">
                    Novo
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="text-sm font-bold text-black line-clamp-1">{product.name}</h4>
                  <p className="text-xs text-[#D4AF37] font-bold mt-1">
                    {product.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
