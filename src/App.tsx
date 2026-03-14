import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import SellerDashboard from './pages/SellerDashboard';
import Chat from './pages/Chat';
import CategoryPage from './pages/CategoryPage';
import Layout from './components/Layout';
import AuthModal from './components/AuthModal';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-white">
        <div className="animate-pulse flex flex-col items-center">
          <h1 className="text-4xl font-bold text-[#D4AF37] mb-4">BISNO</h1>
          <p className="text-sm opacity-50 italic">O marketplace digital de Angola</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Layout user={user} onAuthClick={() => setShowAuthModal(true)}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile user={user} onAuthClick={() => setShowAuthModal(true)} />} />
          <Route path="/seller" element={<SellerDashboard user={user} onAuthClick={() => setShowAuthModal(true)} />} />
          <Route path="/chat" element={<Chat user={user} onAuthClick={() => setShowAuthModal(true)} />} />
          <Route path="/chat/:id" element={<Chat user={user} onAuthClick={() => setShowAuthModal(true)} />} />
        </Routes>
      </Layout>

      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
    </Router>
  );
}
