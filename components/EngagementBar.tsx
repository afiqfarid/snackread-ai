import React, { useState } from 'react';
import { Heart, Bookmark, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface EngagementBarProps {
  likes: number;
  saves: number;
  shares: number;
  onShare: () => void;
}

const EngagementBar: React.FC<EngagementBarProps> = ({ likes, saves, shares, onShare }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [saveCount, setSaveCount] = useState(saves);

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(prev => prev - 1);
    } else {
      setLikeCount(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    if (isSaved) {
      setSaveCount(prev => prev - 1);
    } else {
      setSaveCount(prev => prev + 1);
    }
    setIsSaved(!isSaved);
  };

  const formatCount = (count: number) => {
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'k';
    }
    return count.toString();
  };

  return (
    <div className="flex flex-col items-center gap-6">
      
      {/* Like Button */}
      <div className="flex flex-col items-center gap-1">
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={handleLike}
          className="p-2 rounded-full bg-black/20 backdrop-blur-sm transition-colors"
        >
          <Heart
            className={`w-8 h-8 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`}
            strokeWidth={isLiked ? 0 : 2}
          />
        </motion.button>
        <span className="text-xs font-medium drop-shadow-md">{formatCount(likeCount)}</span>
      </div>

      {/* Save Button */}
      <div className="flex flex-col items-center gap-1">
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={handleSave}
          className="p-2 rounded-full bg-black/20 backdrop-blur-sm transition-colors"
        >
          <Bookmark
            className={`w-8 h-8 ${isSaved ? 'fill-yellow-400 text-yellow-400' : 'text-white'}`}
            strokeWidth={isSaved ? 0 : 2}
          />
        </motion.button>
        <span className="text-xs font-medium drop-shadow-md">{formatCount(saveCount)}</span>
      </div>

      {/* Share Button */}
      <div className="flex flex-col items-center gap-1">
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={onShare}
          className="p-2 rounded-full bg-black/20 backdrop-blur-sm transition-colors text-white"
        >
          <Share2 className="w-8 h-8" />
        </motion.button>
        <span className="text-xs font-medium drop-shadow-md">{formatCount(shares)}</span>
      </div>
      
    </div>
  );
};

export default EngagementBar;