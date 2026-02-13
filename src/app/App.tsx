import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { MobileNav } from './components/MobileNav';
import { ReportForm } from './components/ReportForm';
import { AuthModal } from './components/AuthModal';
import { Toaster, toast } from 'sonner';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from 'next-themes';
import { Home } from './pages/Home';
import { Community } from './pages/Community';

function Layout() {
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  const handleReportClick = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to report an item');
      setIsAuthOpen(true);
      return;
    }
    setIsReportOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300 pb-20 md:pb-0">
      <Navbar 
        onOpenReport={handleReportClick} 
        onOpenAuth={() => setIsAuthOpen(true)}
      />
      
      <Routes>
        <Route path="/" element={<Home onOpenReport={handleReportClick} onOpenAuth={() => setIsAuthOpen(true)} />} />
        <Route path="/community" element={<Community />} />
      </Routes>

      <MobileNav 
        onOpenReport={handleReportClick} 
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <ReportForm 
        isOpen={isReportOpen} 
        onClose={() => setIsReportOpen(false)} 
        onSuccess={() => {
            window.location.reload(); 
        }}
      />
      
      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthProvider>
        <BrowserRouter>
          <Toaster position="top-center" richColors theme="system" />
          <Layout />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
