import React from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { Item } from '../types';
import { motion } from 'motion/react';

interface ItemCardProps {
  item: Item;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const isLost = item.type === 'lost';
  const locationName = typeof item.location === 'string' ? item.location : item.location?.name || 'Unknown Location';
  
  const imageUrl = item.images && item.images.length > 0 
    ? item.images[0] 
    : `https://source.unsplash.com/random/400x300/?${item.category}`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group overflow-hidden rounded-2xl bg-white dark:bg-gray-900 shadow-sm transition-all hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:shadow-indigo-900/10 border border-gray-100 dark:border-white/5"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={imageUrl}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        
        <div className="absolute left-3 top-3">
          <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-md ${
            isLost 
              ? 'bg-red-500/90 text-white' 
              : 'bg-emerald-500/90 text-white'
          }`}>
            {isLost ? 'LOST' : 'FOUND'}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{item.category}</span>
          <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {new Date(item.createdAt).toLocaleDateString()}
          </span>
        </div>
        
        <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
          {item.title}
        </h3>
        
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between border-t border-gray-100 dark:border-white/10 pt-3">
          <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate max-w-[120px]">{locationName}</span>
          </div>
          <button className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
            Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};
