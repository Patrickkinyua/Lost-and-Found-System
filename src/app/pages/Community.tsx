import React, { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { User } from '../types';
import { useAuth } from '../context/AuthContext';
import { Search, Star, User as UserIcon, Loader2, Shield } from 'lucide-react';

export const Community: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await api.get('/users');
        setUsers(data.users || []);
      } catch (error) {
        console.error('Failed to fetch users', error);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchUsers();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="rounded-full bg-indigo-100 dark:bg-indigo-900/30 p-6 mb-6">
          <Shield className="h-12 w-12 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Join the Community</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md mb-8">
          Sign in to view our community of helpers, see their ratings, and connect with people who can help you find what you've lost.
        </p>
      </div>
    );
  }

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.bio?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Community Members</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Meet the people making our lost & found community great.
          </p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 py-2 pl-9 pr-4 text-sm text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-600 dark:text-indigo-400" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredUsers.map((user) => (
            <div 
              key={user._id} 
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/5 shadow-sm transition-all hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:shadow-indigo-900/10"
            >
              <div className="h-24 bg-gradient-to-br from-indigo-500 to-purple-600 dark:from-indigo-900 dark:to-purple-900">
                {user.coverimg && (
                  <img 
                    src={user.coverimg} 
                    alt="" 
                    className="h-full w-full object-cover opacity-50"
                  />
                )}
              </div>
              
              <div className="relative px-6 pb-6">
                <div className="-mt-12 mb-4">
                  <div className="inline-flex rounded-full p-1 bg-white dark:bg-gray-900">
                    {user.profileimg ? (
                      <img 
                        src={user.profileimg} 
                        alt={user.name} 
                        className="h-20 w-20 rounded-full object-cover border-2 border-white dark:border-gray-800"
                      />
                    ) : (
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 border-2 border-white dark:border-gray-800 text-gray-400">
                        <UserIcon className="h-10 w-10" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {user.name}
                  </h3>
                  {user.bio && (
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                      {user.bio}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 dark:border-white/5 pt-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {user.rating?.toFixed(1) || 'New'}
                    </span>
                  </div>
                  {user.link && (
                    <a 
                      href={user.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      Visit Profile
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
