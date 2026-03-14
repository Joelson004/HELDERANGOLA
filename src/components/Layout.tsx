import React from 'react';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import { User } from 'firebase/auth';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onAuthClick: () => void;
}

export default function Layout({ children, user, onAuthClick }: LayoutProps) {
  return (
    <div className="min-h-screen bg-neutral-50 pb-20 md:pb-0">
      <Navbar user={user} onAuthClick={onAuthClick} />
      <main className="max-w-7xl mx-auto px-4 py-4">
        {children}
      </main>
      <BottomNav user={user} />
    </div>
  );
}
