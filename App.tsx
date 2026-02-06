import React, { useEffect, useState, useMemo } from 'react';
import ArticleSlide from './components/ArticleSlide';
import CategorySidebar from './components/CategorySidebar';
import ShareModal from './components/ShareModal';
import { articlesEn, articlesMs } from './data/mockData';
import { Article } from './types';
import { ChevronDown, Menu, Globe } from 'lucide-react';
import { motion, useMotionValue, animate, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [windowHeight, setWindowHeight] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 0
  );
  
  // Responsive State
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Share Modal State
  const [sharingArticle, setSharingArticle] = useState<Article | null>(null);

  // Language State
  const [language, setLanguage] = useState<'en' | 'ms'>('en');
  const currentArticles = language === 'en' ? articlesEn : articlesMs;

  // Active Category State
  // Initialize with the current language's first category
  const [activeCategory, setActiveCategory] = useState(currentArticles[0].category);

  const y = useMotionValue(0);

  useEffect(() => {
    const handleResize = () => {
      setWindowHeight(window.innerHeight);
      setIsDesktop(window.innerWidth >= 1280); // xl breakpoint
    };
    
    // Initial check
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Track scroll position to update active category
  useEffect(() => {
    // Helper function to update category based on scroll
    const updateCategory = () => {
        const index = Math.round(Math.abs(y.get()) / windowHeight);
        const clampedIndex = Math.max(0, Math.min(index, currentArticles.length - 1));
        const currentArticle = currentArticles[clampedIndex];
        
        if (currentArticle) {
            setActiveCategory(prev => (prev !== currentArticle.category ? currentArticle.category : prev));
        }
    };

    // Run once immediately to ensure category matches language on switch
    updateCategory();

    // Subscribe to changes
    return y.on("change", () => updateCategory());
  }, [y, windowHeight, currentArticles]); // Depend on currentArticles so it re-runs on language switch

  // Calculate drag constraints
  const maxScroll = -((currentArticles.length - 1) * windowHeight);

  // Derive unique categories and their starting indices
  const uniqueCategories = useMemo(() => {
    const cats: { name: string; startIndex: number }[] = [];
    const seen = new Set<string>();
    currentArticles.forEach((article, index) => {
      if (!seen.has(article.category)) {
        seen.add(article.category);
        cats.push({ name: article.category, startIndex: index });
      }
    });
    return cats;
  }, [currentArticles]);

  const handleCategorySelect = (index: number) => {
    // Animate to the target slide position
    const targetY = -index * windowHeight;
    animate(y, targetY, {
      type: "spring",
      stiffness: 60,
      damping: 20,
      mass: 1
    });
  };

  const handleShare = (article: Article) => {
    setSharingArticle(article);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ms' : 'en');
  };

  return (
    <main className="h-[100dvh] w-full overflow-hidden bg-black relative touch-none">
      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {!isDesktop && isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Share Modal */}
      <ShareModal 
        isOpen={!!sharingArticle} 
        onClose={() => setSharingArticle(null)} 
        article={sharingArticle} 
      />

      {/* Global Header / Branding - Fixed Overlay */}
      <header className="fixed top-0 left-0 w-full p-4 z-50 pointer-events-none flex justify-between items-start bg-gradient-to-b from-black/60 to-transparent h-24">
        <div className="flex items-center gap-4 pointer-events-auto">
            {/* Hamburger Menu (Mobile Only) */}
            {!isDesktop && (
              <button 
                onClick={() => setIsMenuOpen(true)}
                className="p-2 -ml-2 text-white hover:bg-white/10 rounded-full transition-colors"
                aria-label="Open Menu"
              >
                <Menu size={24} />
              </button>
            )}
            
            <div className="flex flex-col">
                <h1 className="text-xl font-bold tracking-tighter text-white drop-shadow-lg">SnackRead.</h1>
                <span className="text-[10px] text-gray-300 uppercase tracking-widest opacity-80">Daily Digest</span>
            </div>
        </div>

        {/* Language Switcher */}
        <div className="pointer-events-auto">
             <button 
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/5 transition-all active:scale-95 group shadow-lg"
             >
                <Globe size={16} className="text-white/70 group-hover:text-white transition-colors" />
                <div className="flex items-center text-xs font-bold tracking-wider">
                    <span className={`transition-colors duration-300 ${language === 'en' ? 'text-white' : 'text-white/40'}`}>EN</span>
                    <span className="mx-1.5 text-white/20">|</span>
                    <span className={`transition-colors duration-300 ${language === 'ms' ? 'text-white' : 'text-white/40'}`}>MS</span>
                </div>
             </button>
        </div>
      </header>

      {/* Category Sidebar (Handles both Desktop and Mobile rendering) */}
      <CategorySidebar 
        categories={uniqueCategories} 
        onSelect={handleCategorySelect}
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        isDesktop={isDesktop}
        activeCategory={activeCategory}
      />

      {/* Draggable Container */}
      <motion.div
        className="w-full cursor-grab active:cursor-grabbing"
        style={{ y }}
        drag="y"
        dragConstraints={{ top: maxScroll, bottom: 0 }}
        dragElastic={0.2}
        dragTransition={{
          power: 0.2,
          timeConstant: 200,
          modifyTarget: (target) => {
            // Snap to the nearest windowHeight (100vh increment)
            const h = window.innerHeight;
            return Math.round(target / h) * h;
          }
        }}
      >
        {currentArticles.map((article) => (
          <section key={`${article.id}-${language}`} className="h-[100dvh] w-full relative">
            <ArticleSlide article={article} onShare={() => handleShare(article)} />
          </section>
        ))}
      </motion.div>

      {/* Floating Scroll Hint */}
      <motion.div 
        className="fixed bottom-6 left-1/2 -translate-x-1/2 text-white/50 z-30 pointer-events-none"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </main>
  );
};

export default App;