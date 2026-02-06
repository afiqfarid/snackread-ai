import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface Category {
  name: string;
  startIndex: number;
}

interface CategorySidebarProps {
  categories: Category[];
  onSelect: (index: number) => void;
  isOpen: boolean;
  onClose: () => void;
  isDesktop: boolean;
  activeCategory: string;
}

const CategorySidebar: React.FC<CategorySidebarProps> = ({ 
  categories, 
  onSelect, 
  isOpen, 
  onClose, 
  isDesktop,
  activeCategory
}) => {
  // Desktop Version: Persistent minimal sidebar
  if (isDesktop) {
    return (
      <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-8">
        {categories.map((cat, i) => {
          const isActive = cat.name === activeCategory;
          return (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: 1, 
                x: 0, 
                scale: isActive ? 1.1 : 1 
              }}
              transition={{ delay: 0.5 + (i * 0.1) }}
              whileHover={{ x: 5, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelect(cat.startIndex)}
              className="text-left group flex items-center gap-4 relative pl-2"
            >
              <div 
                className={`absolute left-0 w-0.5 h-full rounded-full transition-colors duration-300 ${
                  isActive ? 'bg-green-400' : 'bg-white/10 group-hover:bg-green-400'
                }`} 
              />
              <span 
                className={`text-xs font-bold transition-colors duration-300 uppercase tracking-[0.2em] ${
                  isActive ? 'text-white' : 'text-white/40 group-hover:text-white'
                }`}
              >
                {cat.name}
              </span>
            </motion.button>
          );
        })}
      </nav>
    );
  }

  // Mobile Version: Slide-in Drawer
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          exit={{ x: '-100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed top-0 left-0 h-full w-[80%] max-w-sm bg-[#121212]/95 backdrop-blur-xl border-r border-white/10 z-50 p-6 pt-8 flex flex-col shadow-2xl"
        >
          {/* Mobile Header with Close Button */}
          <div className="flex justify-between items-center mb-10">
            <span className="text-lg font-bold text-white tracking-tight">Categories</span>
            <button 
              onClick={onClose}
              className="p-2 bg-white/5 rounded-full text-white/70 hover:text-white active:scale-95 transition-all"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            {categories.map((cat, i) => {
              const isActive = cat.name === activeCategory;
              return (
                <motion.button
                  key={cat.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + (i * 0.05) }}
                  onClick={() => {
                    onSelect(cat.startIndex);
                    onClose();
                  }}
                  className="text-left group flex items-center gap-4"
                >
                  <div 
                    className={`w-1 h-8 rounded-full transition-colors duration-300 ${
                      isActive ? 'bg-green-400' : 'bg-white/10 group-hover:bg-green-400'
                    }`} 
                  />
                  <span 
                    className={`text-xl font-medium transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-white/60 group-hover:text-white'
                    }`}
                  >
                    {cat.name}
                  </span>
                </motion.button>
              );
            })}
          </nav>
          
          <div className="mt-auto pb-8 text-white/20 text-xs uppercase tracking-widest text-center">
            SnackRead Daily
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default CategorySidebar;