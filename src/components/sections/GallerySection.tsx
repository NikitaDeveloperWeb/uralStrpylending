"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import SectionTitle from "@/components/ui/SectionTitle";

import banya4x4 from "../../img/works/banya_4x4.jpg";
import barnhouse1 from "../../img/works/barnhoue.jpg";
import barnhouse2 from "../../img/works/barnHouse2.jpg";
import bathroom from "../../img/works/bathroom.jpg";
import house1 from "../../img/works/home.jpg";
import house2 from "../../img/works/home5.jpg";
import house3 from "../../img/works/house2.jpg";
import house4 from "../../img/works/house_banya.jpg";
import house5 from "../../img/works/house_banya2.jpg";
import karkas from "../../img/works/karkas1.jpg";
import veranda1 from "../../img/works/veranda.jpg";
import veranda2 from "../../img/works/veranda2.jpg";
import xozblok1 from "../../img/works/хозблок.jpg";
import xozblok2 from "../../img/works/хозблок3.jpg";

const galleryImages = [
  { id: 1, src: banya4x4.src, title: "Баня 4×4" },
  { id: 2, src: barnhouse1.src, title: "Барнхаус" },
  { id: 3, src: barnhouse2.src, title: "Барнхаус — проект" },
  { id: 4, src: bathroom.src, title: "Баня с моечной" },
  { id: 5, src: house1.src, title: "Дом — проект" },
  { id: 6, src: house2.src, title: "Дом 5" },
  { id: 7, src: house3.src, title: "Дом 2" },
  { id: 8, src: house4.src, title: "Дом с баней" },
  { id: 9, src: house5.src, title: "Дом с баней — проект" },
  { id: 10, src: karkas.src, title: "Каркасный дом" },
  { id: 11, src: veranda1.src, title: "Веранда" },
  { id: 12, src: veranda2.src, title: "Веранда — проект" },
  { id: 13, src: xozblok1.src, title: "Хозблок" },
  { id: 14, src: xozblok2.src, title: "Хозблок — проект" },
];

const ITEMS_PER_PAGE = 1;

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(galleryImages.length / ITEMS_PER_PAGE);

  const start = currentPage * ITEMS_PER_PAGE;
  const pageImages = galleryImages.slice(start, start + ITEMS_PER_PAGE);

  const openLightbox = (index: number) => {
    setLightboxIndex(start + index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = "";
  };

  const nextImage = () => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % galleryImages.length : null
    );
  };

  const prevImage = () => {
    setLightboxIndex((prev) =>
      prev !== null
        ? (prev - 1 + galleryImages.length) % galleryImages.length
        : null
    );
  };

  const goNextPage = () => {
    setCurrentPage((p) => (p + 1) % totalPages);
  };

  const goPrevPage = () => {
    setCurrentPage((p) => (p - 1 + totalPages) % totalPages);
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-background relative bg-pattern-frame">
      <div className="absolute top-0 left-0 right-0 h-px bg-line" />
      <div className="max-w-7xl xl:max-w-7xl mx-auto px-6 sm:px-8">
        <ScrollAnimation>
          <SectionTitle
            title="Наши работы"
            subtitle="Посмотрите на реализованные бани и дома"
          />
        </ScrollAnimation>

        <div className="relative">
          <button
            onClick={goPrevPage}
            disabled={totalPages <= 1}
            className="absolute -left-3 sm:-left-8 md:-left-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-dark-card border border-line flex items-center justify-center text-foreground hover:text-accent hover:border-accent transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-accent/10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {pageImages.map((image, index) => (
              <ScrollAnimation key={image.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="relative group cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl border border-line hover:border-accent/50 transition-all duration-500"
                  onClick={() => openLightbox(index)}
                >
                  <div className="relative h-[20rem] sm:h-[28rem] md:h-[32rem] lg:h-[42rem] bg-dark-card">
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="inline-flex items-center gap-2 text-white/90 text-sm">
                      <span className="w-8 h-px bg-white/60" />
                      <span>Подробнее</span>
                    </span>
                  </div>
                </motion.div>
              </ScrollAnimation>
            ))}
          </motion.div>

          <button
            onClick={goNextPage}
            disabled={totalPages <= 1}
            className="absolute -right-3 sm:-right-8 md:-right-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-dark-card border border-line flex items-center justify-center text-foreground hover:text-accent hover:border-accent transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-accent/10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 sm:gap-3 mt-6 sm:mt-10">
            <button
              onClick={goPrevPage}
              className="w-10 h-10 rounded-lg border border-line flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === currentPage
                    ? "w-8 sm:w-10 bg-accent"
                    : "w-3 sm:w-2 bg-line hover:bg-accent/50"
                }`}
              />
            ))}
            <button
              onClick={goNextPage}
              className="w-10 h-10 rounded-lg border border-line flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>

            {totalPages > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-4 sm:left-8 text-white/70 hover:text-white transition-colors z-10 p-2"
                >
                  <ChevronLeft className="w-10 h-10" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-4 sm:right-8 text-white/70 hover:text-white transition-colors z-10 p-2"
                >
                  <ChevronRight className="w-10 h-10" />
                </button>
              </>
            )}

            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-6xl max-h-[85vh] px-4 sm:px-12"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={galleryImages[lightboxIndex].src}
                  alt={galleryImages[lightboxIndex].title}
                  className="w-full max-h-[75vh] object-contain bg-black/40"
                />
              </div>
              <p className="text-center text-white/40 mt-4 text-sm">
                {lightboxIndex + 1} / {galleryImages.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
