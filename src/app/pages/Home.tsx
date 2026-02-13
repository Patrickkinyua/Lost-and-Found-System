import React, { useState, useEffect } from 'react';
import { ItemCard } from '../components/ItemCard';
import { Item } from '../types';
import { Search, ArrowRight, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '../lib/api';

import heroIllustration from '../assets/hero-illustration.png';

interface HomeProps {
  onOpenReport: () => void;
  onOpenAuth: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenReport }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'lost' | 'found'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchItems = async () => {
    setLoading(true);
    try {
      let url = '/items?limit=50';
      
      if (searchTerm.length >= 2) {
        url = `/items/search?q=${encodeURIComponent(searchTerm)}`;
        if (filter !== 'all') {
            url += `&type=${filter}`;
        }
      } else {
         if (filter !== 'all') {
             url += `&type=${filter}`;
         }
      }
      
      const { data } = await api.get(url);
      setItems(data.items || []);
    } catch (error: any) {
      console.error('Fetch Items Error:', error.response?.data);
      if (error.response?.status !== 404) {
         toast.error(error.response?.data?.message || 'Failed to load items');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
        fetchItems();
    }, 500);
    return () => clearTimeout(timer);
  }, [filter, searchTerm]);

  return (
    <main>
        {/* Modern Catchy Hero Section */}
        <div className="relative isolate overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] dark:bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.900),theme(colors.gray.900))] opacity-50"></div>
            <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white/50 dark:bg-white/5 shadow-xl shadow-indigo-600/10 ring-1 ring-indigo-50 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center"></div>
            
            <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <div className="mb-8 flex justify-center">
                    <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 dark:text-gray-400 ring-1 ring-gray-900/10 dark:ring-white/10 hover:ring-gray-900/20 dark:hover:ring-white/20 transition-all">
                        Announcing our new community features. <a href="/community" className="font-semibold text-indigo-600 dark:text-indigo-400"><span className="absolute inset-0" aria-hidden="true"></span>Read more <span aria-hidden="true">&rarr;</span></a>
                    </div>
                </div>
                <h1 className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-indigo-800 to-gray-900 dark:from-white dark:via-indigo-200 dark:to-white sm:text-7xl mb-6">
                  Lost it? <span className="text-indigo-600 dark:text-indigo-400">FindIt.</span>
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                  The modern community-powered lost and found. Connect with neighbors to recover what matters most. Fast, secure, and always free.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <button 
                    onClick={onOpenReport}
                    className="group relative inline-flex items-center gap-2 rounded-full bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 hover:shadow-indigo-600/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all hover:-translate-y-0.5"
                  >
                    <Sparkles className="h-4 w-4" />
                    Report an Item
                  </button>
                  <a href="#browse" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white flex items-center gap-1 hover:gap-2 transition-all">
                    Browse Listings <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="mt-16 flow-root sm:mt-24">
                <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 dark:bg-white/5 dark:ring-white/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                  <img
                    src={heroIllustration}
                    alt="Community App Screenshot"
                    className="rounded-md shadow-2xl ring-1 ring-gray-900/10 dark:ring-white/10"
                  />
                </div>
              </div>
            </div>
        </div>

        {/* Filter Bar */}
        <div id="browse" className="sticky top-16 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-white/10 px-4 py-4 sm:px-6 lg:px-8 transition-colors">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 rounded-xl bg-gray-100 dark:bg-white/5 p-1.5 shadow-sm border border-gray-200 dark:border-white/5">
              <button
                onClick={() => setFilter('all')}
                className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-all ${
                  filter === 'all' 
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('lost')}
                className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-all ${
                  filter === 'lost' 
                    ? 'bg-red-500/10 text-red-600 dark:text-red-400 shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Lost
              </button>
              <button
                onClick={() => setFilter('found')}
                className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-all ${
                  filter === 'found' 
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Found
              </button>
            </div>

            <div className="relative w-full sm:w-72 group">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 py-2 pl-9 pr-4 text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-20">
                <div className="relative">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600 dark:border-indigo-400"></div>
                </div>
            </div>
          ) : (
            <>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((item) => (
                    <ItemCard key={item._id} item={item} />
                    ))}
                </div>
                
                {items.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                    <div className="rounded-full bg-gray-50 dark:bg-white/5 p-8 mb-4">
                        <Search className="h-10 w-10 text-gray-400 dark:text-gray-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">No items found</h3>
                    <p className="mt-2 text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                        We couldn't find any items matching your search. Try adjusting your filters or search terms.
                    </p>
                    <button 
                        onClick={() => {setFilter('all'); setSearchTerm('')}}
                        className="mt-6 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500"
                    >
                        Clear all filters
                    </button>
                    </div>
                )}
            </>
          )}
        </div>
    </main>
  );
};
