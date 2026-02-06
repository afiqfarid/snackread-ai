import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ChevronRight } from 'lucide-react';
import { Article } from '../types';
import EngagementBar from './EngagementBar';

interface ArticleSlideProps {
  article: Article;
  onShare: () => void;
}

const ArticleSlide: React.FC<ArticleSlideProps> = ({ article, onShare }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <article className="relative w-full h-full snap-start overflow-hidden bg-gray-900">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover opacity-90"
        />
        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
      </div>

      {/* Reading Progress Indicator (Top) */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/20 z-20">
        <motion.div
          className="h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          initial={{ width: '0%' }}
          whileInView={{ width: '100%' }}
          viewport={{ once: false }}
          transition={{ duration: 7, ease: 'linear' }} // Simulated reading time
        />
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 pb-24 md:pb-12 md:p-12 z-10 max-w-4xl mx-auto w-full">
        <div className="flex flex-row items-end justify-between w-full">
          
          {/* Text Content Area */}
          <div className="flex-1 pr-10 md:pr-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider text-white border border-white/10">
                {article.category}
              </span>
              <div className="flex items-center gap-1 text-white/80 text-xs font-medium bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm">
                <Clock className="w-3 h-3" />
                <span>{article.readTime}</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-4xl md:text-6xl font-black leading-tight mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 drop-shadow-sm"
            >
              {article.title}
            </motion.h1>

            {/* Bullet Points List */}
            <motion.ul
              className="space-y-4 mb-2"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
            >
              {article.summaryPoints.map((point, index) => (
                <motion.li 
                  key={index} 
                  variants={itemVariants}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1 flex-shrink-0 text-white/90 bg-white/10 p-1 rounded-full backdrop-blur-sm">
                    <ChevronRight size={16} strokeWidth={3} />
                  </span>
                  <span className="text-lg md:text-xl text-gray-200 font-normal leading-relaxed drop-shadow-md">
                    {point}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
            
            <motion.div
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 transition={{ duration: 0.5, delay: 0.8 }}
                 className="mt-8 flex items-center gap-2 text-sm text-gray-400"
            >
                <span className="font-medium text-white">{article.author}</span>
                <span>•</span>
                <span>{article.publishedTime}</span>
            </motion.div>
          </div>

          {/* Engagement Sidebar (Desktop: Right aligned within container, Mobile: Absolute right) */}
          <div className="absolute right-2 bottom-20 md:static md:bottom-auto">
             <EngagementBar 
                likes={article.likes} 
                saves={article.saves} 
                shares={article.shares}
                onShare={onShare}
             />
          </div>

        </div>
      </div>
    </article>
  );
};

export default ArticleSlide;