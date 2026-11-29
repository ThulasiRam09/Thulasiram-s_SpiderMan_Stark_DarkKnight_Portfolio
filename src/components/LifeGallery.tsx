import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, 
  MapPin, 
  Sparkles, 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Eye,
  Heart
} from 'lucide-react';
import { galleryItems } from '../data/portfolioData';
import { GalleryItem } from '../types';
import { BatmanEmblem } from './BatmanLogo';
import { soundManager } from '../utils/SoundManager';

type CategoryFilter = 'all' | 'myself' | 'beach' | 'trips' | 'friends';

export const LifeGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const categories: { key: CategoryFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All Archives', count: galleryItems.length },
    { key: 'myself', label: 'Myself & Life', count: galleryItems.filter(i => i.category === 'myself').length },
    { key: 'beach', label: 'Marina Beach, Chennai', count: galleryItems.filter(i => i.category === 'beach').length },
    { key: 'trips', label: 'Tirumala & Trips', count: galleryItems.filter(i => i.category === 'trips').length },
    { key: 'friends', label: 'With Friends', count: galleryItems.filter(i => i.category === 'friends').length },
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (item: GalleryItem) => {
    soundManager.playClick();
    setSelectedPhoto(item);
  };

  const closeLightbox = () => {
    soundManager.playClick();
    setSelectedPhoto(null);
  };

  const nextPhoto = () => {
    if (!selectedPhoto) return;
    const currentIndex = filteredItems.findIndex(i => i.id === selectedPhoto.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setSelectedPhoto(filteredItems[nextIndex]);
    soundManager.playClick();
  };

  const prevPhoto = () => {
    if (!selectedPhoto) return;
    const currentIndex = filteredItems.findIndex(i => i.id === selectedPhoto.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedPhoto(filteredItems[prevIndex]);
    soundManager.playClick();
  };

  return (
    <section id="gallery" className="py-28 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-batman-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -left-40 w-96 h-96 bg-batman-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-batman-gold/10 border border-batman-gold/30 text-batman-gold text-xs font-mono font-bold tracking-widest uppercase mb-4 shadow-batman">
            <Camera className="w-3.5 h-3.5 text-batman-gold" />
            <span>Wayne Surveillance Archive</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-wider text-theme-heading uppercase">
            LIFE BEYOND <span className="text-batman-gold">THE COWL</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-theme-muted font-sans leading-relaxed">
            Personal memories, nature explorations across Tirumala hills, ocean moments at Marina Beach Chennai, college corridors, and life beyond the code editor.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="h-0.5 w-12 bg-batman-gold/50 rounded-full" />
            <BatmanEmblem className="w-4 h-4" color="#F5C518" />
            <span className="h-0.5 w-12 bg-batman-gold/50 rounded-full" />
          </div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => {
                  soundManager.playClick();
                  setActiveCategory(cat.key);
                }}
                className={`px-4 sm:px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-batman-gold text-gotham-bg shadow-batman scale-105'
                    : 'bg-gotham-surface text-theme-muted hover:text-theme-heading border border-gotham-border hover:border-batman-gold/40'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  isActive ? 'bg-black/20 text-black' : 'bg-gotham-card text-batman-gold'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Photo Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item, idx) => {
              const isHorizontal = item.id === 'life-3' || item.imageUrl.includes('curb') || item.imageUrl.includes('sunset_lake');
              return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => openLightbox(item)}
                className={`group relative rounded-2xl overflow-hidden bg-gotham-surface border border-gotham-border hover:border-batman-gold/60 transition-all cursor-pointer shadow-lg hover:shadow-batman ${
                  isHorizontal ? 'sm:col-span-2' : ''
                }`}
              >
                {/* Image Container */}
                <div className={`relative overflow-hidden bg-gotham-card ${
                  isHorizontal ? 'aspect-[16/9]' : 'aspect-[3/4]'
                }`}>
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter group-hover:brightness-105"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  {/* Top Badge: Category */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-black/60 backdrop-blur-md text-batman-gold border border-batman-gold/40">
                      {item.categoryLabel}
                    </span>
                    {item.featured && (
                      <span className="p-1 rounded-full bg-batman-gold text-gotham-bg" title="Highlighted Photo">
                        <Sparkles className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>

                  {/* Hover Quick Action */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="p-2 rounded-xl bg-black/60 backdrop-blur-md text-batman-gold border border-batman-gold/40 hover:bg-batman-gold hover:text-black transition-colors">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Bottom Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-1 group-hover:translate-y-0 transition-transform">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-batman-gold mb-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>

                    <h3 className="text-sm font-bold font-sans text-white group-hover:text-batman-gold transition-colors line-clamp-1">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-300 font-sans line-clamp-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
              onClick={closeLightbox}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-3 rounded-2xl bg-white/10 hover:bg-batman-gold hover:text-black text-white transition-all z-20"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev / Next Buttons */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevPhoto();
                }}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-2xl bg-black/60 hover:bg-batman-gold hover:text-black text-white border border-white/20 transition-all z-20"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextPhoto();
                }}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-2xl bg-black/60 hover:bg-batman-gold hover:text-black text-white border border-white/20 transition-all z-20"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Modal Content */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl max-h-[90vh] flex flex-col items-center bg-gotham-surface border border-batman-gold/40 rounded-3xl overflow-hidden shadow-2xl relative"
              >
                <div className="relative max-h-[68vh] overflow-hidden bg-black flex items-center justify-center">
                  <img
                    src={selectedPhoto.imageUrl}
                    alt={selectedPhoto.title}
                    className="max-h-[68vh] w-auto object-contain"
                  />
                </div>

                <div className="p-6 w-full bg-gotham-surface border-t border-gotham-border">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-batman-gold/15 text-batman-gold border border-batman-gold/30">
                      {selectedPhoto.categoryLabel}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-batman-gold" />
                      <span>{selectedPhoto.location}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-sans text-white mb-1">
                    {selectedPhoto.title}
                  </h3>
                  
                  <p className="text-sm text-slate-300 font-sans leading-relaxed">
                    {selectedPhoto.caption}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};