import { Home, Grid, ShoppingBag, MessageSquare, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { User as FirebaseUser } from 'firebase/auth';

interface BottomNavProps {
  user: FirebaseUser | null;
}

export default function BottomNav({ user }: BottomNavProps) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-neutral-800 px-6 py-3 flex justify-between items-center z-50">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? 'text-[#D4AF37]' : 'text-neutral-400'}`
        }
      >
        <Home className="w-6 h-6" />
        <span className="text-[10px]">Início</span>
      </NavLink>

      <NavLink
        to="/seller"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? 'text-[#D4AF37]' : 'text-neutral-400'}`
        }
      >
        <ShoppingBag className="w-6 h-6" />
        <span className="text-[10px]">Vender</span>
      </NavLink>

      <NavLink
        to="/chat"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? 'text-[#D4AF37]' : 'text-neutral-400'}`
        }
      >
        <MessageSquare className="w-6 h-6" />
        <span className="text-[10px]">Chat</span>
      </NavLink>

      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? 'text-[#D4AF37]' : 'text-neutral-400'}`
        }
      >
        <User className="w-6 h-6" />
        <span className="text-[10px]">Perfil</span>
      </NavLink>
    </div>
  );
}
