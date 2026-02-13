import React from 'react';
import { Home, Users, PlusCircle, User as UserIcon, LogIn } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface MobileNavProps {
  onOpenReport: () => void;
  onOpenAuth: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ onOpenReport, onOpenAuth }) => {
  const { user, isAuthenticated } = useAuth();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center w-full h-full gap-1 text-[10px] font-medium transition-colors ${
      isActive 
        ? 'text-indigo-600 dark:text-indigo-400' 
        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
    }`;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-t border-gray-200 dark:border-white/10 pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        <NavLink to="/" className={navLinkClass}>
          <Home className="h-6 w-6" />
          <span>Home</span>
        </NavLink>

        <NavLink to="/community" className={navLinkClass}>
          <Users className="h-6 w-6" />
          <span>Community</span>
        </NavLink>

        <button 
            onClick={onOpenReport}
            className="flex flex-col items-center justify-center -mt-6"
        >
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 ring-4 ring-white dark:ring-black transform transition-transform active:scale-95">
                <PlusCircle className="h-7 w-7" />
            </div>
            <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400 mt-1">Report</span>
        </button>

        {isAuthenticated ? (
            <div className="flex flex-col items-center justify-center w-full h-full gap-1 text-[10px] font-medium text-gray-500 dark:text-gray-400">
               {user?.profileimg ? (
                  <img src={user.profileimg} alt="Profile" className="h-6 w-6 rounded-full border border-gray-200 dark:border-gray-700" />
               ) : (
                  <UserIcon className="h-6 w-6" />
               )}
               <span>Profile</span>
            </div>
        ) : (
            <button onClick={onOpenAuth} className="flex flex-col items-center justify-center w-full h-full gap-1 text-[10px] font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200">
                <LogIn className="h-6 w-6" />
                <span>Sign In</span>
            </button>
        )}
      </div>
    </div>
  );
};
