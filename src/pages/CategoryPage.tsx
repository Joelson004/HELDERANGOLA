import { useParams, useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { ChevronLeft, Filter, Star, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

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
    id: '3',
    name: 'PlayStation 5 Slim',
    price: 450000,
    rating: 4.7,
    image: 'https://picsum.photos/seed/ps5/400/400',
    category: 'Electrónicos',
    seller: 'Game Zone'
  }
];

export default function CategoryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const category = CATEGORIES.find(c => c.id === id);

  if (!category) return null;

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl font-black text-black">{category.name}</h1>
        </div>
        <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm border border-neutral-100">
          <Filter className="w-4 h-4" />
          Filtrar
        </button>
      </div>

      {/* Subcategories Scroll */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <button className="flex-shrink-0 px-6 py-2 bg-black text-white rounded-full text-xs font-bold">Tudo</button>
        {category.subcategories.map((sub, idx) => (
          <button key={idx} className="flex-shrink-0 px-6 py-2 bg-white text-black border border-neutral-100 rounded-full text-xs font-bold hover:bg-neutral-50 transition-colors">
            {sub}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {MOCK_PRODUCTS.map((product) => (
          <div
            key={product.id}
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
          </div>
        ))}
      </div>
    </div>
  );
}
