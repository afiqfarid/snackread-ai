import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Article } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  article: Article | null;
}

const SocialIcon = ({ path, color, label }: { path: string; color: string; label: string }) => (
  <button className="flex flex-col items-center gap-2 group">
    <div 
      className="w-14 h-14 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 group-active:scale-95 shadow-lg"
      style={{ backgroundColor: color }}
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" aria-hidden="true">
        <path d={path} />
      </svg>
    </div>
    <span className="text-xs text-gray-300 font-medium">{label}</span>
  </button>
);

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, article }) => {
  if (!article) return null;

  const socialPlatforms = [
    {
      name: 'Facebook',
      color: '#1877F2',
      path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
    },
    {
      name: 'WhatsApp',
      color: '#25D366',
      path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.305-5.266c0-5.435 4.421-9.854 9.864-9.854 2.636 0 5.115 1.026 6.979 2.891s2.89 4.346 2.89 6.982c.005 5.436-4.416 9.855-9.855 9.879"
    },
    {
      name: 'X',
      color: '#000000',
      path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
    },
    {
      name: 'Telegram',
      color: '#229ED9',
      path: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 11.944 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60]"
          />

          {/* Modal */}
          <motion.div
            // Use Framer Motion for centering (-50%, -50%) combined with the animation offset
            initial={{ opacity: 0, scale: 0.9, x: "-50%", y: "-45%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
            exit={{ opacity: 0, scale: 0.9, x: "-50%", y: "-45%" }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="fixed left-1/2 top-1/2 w-[90%] max-w-sm bg-gray-900 border border-white/10 rounded-3xl p-6 z-[70] shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Share Article</h3>
              <button 
                onClick={onClose}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white/80 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Preview */}
            <div className="bg-white/5 rounded-2xl p-4 mb-8">
              <p className="text-sm text-white/60 mb-1 uppercase tracking-wider text-[10px]">Sharing</p>
              <p className="text-white font-serif text-lg leading-snug line-clamp-2">
                {article.title}
              </p>
            </div>

            {/* Social Icons Grid */}
            <div className="flex justify-between px-2 pb-4">
              {socialPlatforms.map((platform) => (
                <SocialIcon 
                  key={platform.name}
                  label={platform.name}
                  color={platform.color}
                  path={platform.path}
                />
              ))}
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ShareModal;
