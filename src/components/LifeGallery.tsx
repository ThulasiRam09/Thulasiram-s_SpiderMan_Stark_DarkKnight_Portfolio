import React, { useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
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
  Heart,
  Zap
} from 'lucide-react';
import { galleryItems } from '../data/portfolioData';
import { GalleryItem } from '../types';
import { BatmanEmblem } from './BatmanLogo';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/SoundManager';
import { useModalBehavior } from '../hooks/useModalBehavior';

type CategoryFilter = 'all' | 'myself' | 'beach' | 'trips' | 'friends';

export const LifeGallery: React.FC = () => {
  const { theme } = useTheme();
  const isSpider = theme === 'spider-verse';
  const isIronMan = theme === 'iron-man';
  const isMatrix = theme === 'batcomputer';
  const isLight = theme === 'gotham-day';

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

  const closeLightbox = useCallback(() => {
    soundManager.playClick();
    setSelectedPhoto(null);
  }, []);

  useModalBehavior(!!selectedPhoto, closeLightbox);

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
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 border ${
            isIronMan
              ? 'bg-[#E62429]/10 border-[#B5121B]/50 text-[#D6A84F] shadow-[0_0_20px_rgba(230,36,41,0.2)]'
              : 'bg-batman-gold/10 border-batman-gold/30 text-batman-gold shadow-batman'
          }`}>
            <Camera className={`w-3.5 h-3.5 ${isIronMan ? 'text-[#00D9FF]' : 'text-batman-gold'}`} />
            <span>{isIronMan ? 'Stark Visual Archive' : isMatrix ? 'Matrix Visual Log' : 'Wayne Surveillance Archive'}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-wider text-theme-heading uppercase">
            LIFE BEYOND{' '}
            <span className={isIronMan ? 'text-[#E62429]' : 'text-batman-gold'}>
              {isIronMan ? 'THE ARMOR' : isMatrix ? 'THE TERMINAL' : 'THE COWL'}
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-theme-muted font-sans leading-relaxed">
            Personal memories, nature explorations across Tirumala hills, ocean moments at Marina Beach Chennai, college corridors, and life beyond the code editor.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="h-0.5 w-12 bg-batman-gold/50 rounded-full" />
            {isIronMan ? (
              <Zap className="w-4 h-4 text-[#00D9FF] fill-[#00D9FF]" />
            ) : (
              <BatmanEmblem className="w-4 h-4" color={isMatrix ? "#00FF66" : isLight ? "#D4A900" : "#F5C518"} />
            )}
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
              const isFourByThree = item.imageUrl.includes('royal_enfield');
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
                  isHorizontal || isFourByThree ? 'sm:col-span-2' : ''
                }`}
              >
                {/* Image Container */}
                <div className={`relative overflow-hidden bg-gotham-card ${
                  isFourByThree ? 'aspect-[4/3]' : isHorizontal ? 'aspect-[16/9]' : 'aspect-[3/4]'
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

        {/* Full-Screen Lightbox Modal (Portaled to document.body above all sections & navbars) */}
        {typeof document !== 'undefined' && createPortal(
          <AnimatePresence>
            {selectedPhoto && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-[10050] flex items-center justify-center p-4 sm:p-8 bg-[#040406]/95 backdrop-blur-md overscroll-none"
                onClick={closeLightbox}
                role="dialog"
                aria-modal="true"
                aria-label={selectedPhoto.title}
              >
                {/* Fixed Always-Visible Top-Right Close Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    closeLightbox();
                  }}
                  className={`fixed top-4 right-4 sm:top-6 sm:right-6 z-[10055] w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-200 hover:scale-110 active:scale-95 shadow-2xl cursor-pointer ${
                    isSpider
                      ? 'bg-[#071026]/90 border-[#E11D48]/80 text-white hover:bg-[#E11D48] hover:shadow-[0_0_22px_rgba(225,29,72,0.65)]'
                      : isIronMan
                      ? 'bg-black/80 border-[#00D9FF]/70 text-[#00D9FF] hover:bg-[#E62429] hover:border-[#E62429] hover:text-white hover:shadow-[0_0_20px_rgba(0,217,255,0.6)]'
                      : isMatrix
                      ? 'bg-black/90 border-[#00FF66]/70 text-[#00FF66] hover:bg-[#00FF66] hover:text-black'
                      : isLight
                      ? 'bg-white/95 border-orange-500/70 text-[#111111] hover:bg-orange-500 hover:text-white'
                      : 'bg-black/80 border-[#F5C518]/70 text-[#F5C518] hover:bg-[#F5C518] hover:text-black hover:shadow-[0_0_20px_rgba(245,197,24,0.6)]'
                  }`}
                  aria-label="Close image preview"
                  title="Close (ESC)"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Prev / Next Buttons */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevPhoto();
                  }}
                  className={`fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full backdrop-blur-md border transition-all z-[10055] cursor-pointer hover:scale-110 ${
                    isSpider
                      ? 'bg-[#071026]/90 border-[#3B82F6]/70 text-white hover:bg-[#2563EB]'
                      : isIronMan
                      ? 'bg-black/80 border-[#00D9FF]/60 text-[#00D9FF] hover:bg-[#E62429] hover:text-white hover:border-[#E62429]'
                      : isMatrix
                      ? 'bg-black/90 border-[#00FF66]/60 text-[#00FF66] hover:bg-[#00FF66] hover:text-black'
                      : isLight
                      ? 'bg-white/95 border-slate-300 text-[#111111] hover:bg-orange-500 hover:text-white hover:border-orange-500'
                      : 'bg-black/80 border-[#F5C518]/50 text-white hover:bg-[#F5C518] hover:text-black'
                  }`}
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextPhoto();
                  }}
                  className={`fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full backdrop-blur-md border transition-all z-[10055] cursor-pointer hover:scale-110 ${
                    isSpider
                      ? 'bg-[#071026]/90 border-[#3B82F6]/70 text-white hover:bg-[#2563EB]'
                      : isIronMan
                      ? 'bg-black/80 border-[#00D9FF]/60 text-[#00D9FF] hover:bg-[#E62429] hover:text-white hover:border-[#E62429]'
                      : isMatrix
                      ? 'bg-black/90 border-[#00FF66]/60 text-[#00FF66] hover:bg-[#00FF66] hover:text-black'
                      : isLight
                      ? 'bg-white/95 border-slate-300 text-[#111111] hover:bg-orange-500 hover:text-white hover:border-orange-500'
                      : 'bg-black/80 border-[#F5C518]/50 text-white hover:bg-[#F5C518] hover:text-black'
                  }`}
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {/* Modal Content Container */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  onClick={(e) => e.stopPropagation()}
                  className={`max-w-4xl w-full max-h-[88vh] flex flex-col items-center rounded-3xl overflow-hidden shadow-2xl relative border ${
                    isSpider
                      ? 'bg-[#071026] border-[#E11D48]/70 shadow-[0_0_65px_rgba(37,99,235,0.45)]'
                      : isIronMan
                      ? 'bg-[#08090D] border-[#00D9FF]/65 shadow-[0_0_60px_rgba(0,217,255,0.28)]'
                      : isMatrix
                      ? 'bg-[#000000] border-[#00FF66]/70 shadow-[0_0_60px_rgba(0,255,102,0.28)]'
                      : isLight
                      ? 'bg-white border-slate-200 shadow-2xl'
                      : 'bg-[#0E0E0E] border-[#F5C518]/50 shadow-[0_0_60px_rgba(245,197,24,0.25)]'
                  }`}
                >
                  <div className={`w-full flex-1 min-h-0 flex items-center justify-center p-2 sm:p-4 overflow-hidden ${
                    isLight ? 'bg-[#F3F4F6]' : 'bg-black'
                  }`}>
                    <img
                      src={selectedPhoto.imageUrl}
                      alt={selectedPhoto.title}
                      className="max-h-[64vh] max-w-full w-auto h-auto object-contain rounded-xl"
                    />
                  </div>

                  <div className={`p-5 sm:p-6 w-full border-t ${
                    isSpider
                      ? 'bg-[#0D1B3D] border-[#3B82F6]/35'
                      : isIronMan
                      ? 'bg-[#0E131D] border-[#00D9FF]/25'
                      : isMatrix
                      ? 'bg-[#020A04] border-[#00FF66]/25'
                      : isLight
                      ? 'bg-white border-slate-200'
                      : 'bg-[#111111] border-white/10'
                  }`}>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase border ${
                        isSpider
                          ? 'bg-[#E11D48]/18 text-[#F8FAFC] border-[#E11D48]/50'
                          : isIronMan
                          ? 'bg-[#00D9FF]/12 text-[#00D9FF] border-[#00D9FF]/45'
                          : isMatrix
                          ? 'bg-[#00FF66]/15 text-[#00FF66] border-[#00FF66]/45'
                          : isLight
                          ? 'bg-orange-500/12 text-orange-600 border-orange-500/40'
                          : 'bg-[#F5C518]/15 text-[#F5C518] border-[#F5C518]/40'
                      }`}>
                        {selectedPhoto.categoryLabel}
                      </span>
                      <div className={`flex items-center gap-1.5 text-xs font-mono ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                        <MapPin className={`w-3.5 h-3.5 ${
                          isSpider
                            ? 'text-[#3B82F6]'
                            : isIronMan
                            ? 'text-[#D6A84F]'
                            : isMatrix
                            ? 'text-[#00FF66]'
                            : isLight
                            ? 'text-orange-500'
                            : 'text-[#F5C518]'
                        }`} />
                        <span>{selectedPhoto.location}</span>
                      </div>
                    </div>

                    <h3 className={`text-lg sm:text-xl font-bold font-sans mb-1 ${isLight ? 'text-[#111111]' : 'text-white'}`}>
                      {selectedPhoto.title}
                    </h3>
                    
                    <p className={`text-xs sm:text-sm font-sans leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {selectedPhoto.caption}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      </div>
    </section>
  );
};