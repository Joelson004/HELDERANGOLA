import { Search, ShoppingCart, User as UserIcon, LogIn, Menu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { User } from 'firebase/auth';
import { auth } from '../firebase';

interface NavbarProps {
  user: User | null;
  onAuthClick: () => void;
}

export default function Navbar({ user, onAuthClick }: NavbarProps) {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-black text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex flex-col items-start leading-none">
          <span className="text-2xl font-bold tracking-tighter text-[#D4AF37]">BISNO</span>
          <span className="text-[8px] font-medium text-white/60 uppercase tracking-widest mt-0.5">Seu pedido, nosso destino</span>
        </Link>

        <div className="flex-1 max-w-xl relative hidden md:block">
          <input
            type="text"
            placeholder="Pesquisar produtos..."
            className="w-full bg-neutral-800 border-none rounded-full py-2 px-10 focus:ring-2 focus:ring-[#D4AF37] outline-none text-sm"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative p-2 hover:bg-neutral-800 rounded-full transition-colors">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute top-0 right-0 bg-[#D4AF37] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </Link>

          {user ? (
            <Link to="/profile" className="flex items-center gap-2 p-1 hover:bg-neutral-800 rounded-full transition-colors">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || ''} className="w-8 h-8 rounded-full object-cover" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-black">
                  <UserIcon className="w-5 h-5" />
                </div>
              )}
            </Link>
          ) : (
            <button
              onClick={onAuthClick}
              className="flex items-center gap-2 bg-[#D4AF37] text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-white transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Entrar</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Pesquisar na BISNO..."
            className="w-full bg-neutral-800 border-none rounded-full py-2 px-10 focus:ring-2 focus:ring-[#D4AF37] outline-none text-sm"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
        </div>
      </div>
    </nav>
  );
}
