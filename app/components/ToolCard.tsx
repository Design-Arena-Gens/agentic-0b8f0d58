'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Star, Calendar, Sparkles, Crown } from 'lucide-react';
import { AITool } from '../data/aiTools';

interface ToolCardProps {
  tool: AITool;
  index: number;
}

export default function ToolCard({ tool, index }: ToolCardProps) {
  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Text & Writing': 'from-blue-500 to-cyan-500',
      'Image Generation': 'from-purple-500 to-pink-500',
      'Video & Audio': 'from-red-500 to-orange-500',
      'Code & Development': 'from-green-500 to-emerald-500',
      'Productivity': 'from-yellow-500 to-amber-500',
      'Research': 'from-indigo-500 to-purple-500',
      'Design': 'from-pink-500 to-rose-500',
      'Marketing': 'from-orange-500 to-red-500',
    };
    return colors[category] || 'from-gray-500 to-slate-500';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 30) {
      return `${diffDays} days ago`;
    } else if (diffDays < 365) {
      const months = Math.floor(diffDays / 30);
      return `${months} ${months === 1 ? 'month' : 'months'} ago`;
    } else {
      const years = Math.floor(diffDays / 365);
      return `${years} ${years === 1 ? 'year' : 'years'} ago`;
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
      
      <div className="relative backdrop-blur-xl bg-white/5 rounded-2xl p-6 border border-white/10 shadow-xl hover:border-white/20 transition-all duration-300 h-full flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                {tool.name}
              </h3>
              {tool.isPremium && (
                <Crown className="w-4 h-4 text-yellow-400" />
              )}
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getCategoryColor(tool.category)} text-white`}>
              {tool.category}
            </div>
          </div>
          
          <motion.a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ExternalLink className="w-5 h-5 text-purple-300" />
          </motion.a>
        </div>

        <p className="text-gray-300 text-sm mb-4 flex-grow leading-relaxed">
          {tool.description}
        </p>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>Released {formatDate(tool.releaseDate)}</span>
          </div>

          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <div className="flex-1 bg-white/10 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${tool.popularity}%` }}
                transition={{ duration: 1, delay: index * 0.05 }}
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-400"
              />
            </div>
            <span className="text-xs text-gray-400">{tool.popularity}%</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {tool.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 rounded-md bg-white/5 text-xs text-gray-400 border border-white/10"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10">
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-gray-400 mb-1 font-semibold">Key Features:</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  {tool.features.slice(0, 3).map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-1">
                      <span className="text-purple-400 mt-0.5">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/0 via-pink-500/0 to-blue-500/0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            backgroundSize: '200% 200%',
          }}
        />
      </div>
    </motion.div>
  );
}
