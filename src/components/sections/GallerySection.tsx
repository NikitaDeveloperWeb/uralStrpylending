"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import SectionTitle from "@/components/ui/SectionTitle";

import img1 from "../../img/works/36261759328234_OGlJFwG3exSp_768x380.jpg";
import img2 from "../../img/works/3c3f3819a29340c28eac8ab161473471a83ae97e.webp";
import img3 from "../../img/works/650_1-768x576.jpg";
import img4 from "../../img/works/86040c1792b70e8e2e57dc8fd618d7fe.jpg";
import img5 from "../../img/works/banya1.jpg";
import img6 from "../../img/works/banya3.webp";
import img7 from "../../img/works/banya_4x4.jpg";
import img8 from "../../img/works/bj2l3mujbphwq63ik39tb86wq3o3m8ia.webp";
import img9 from "../../img/works/home5.jpg";
import img10 from "../../img/works/karkas1.jpg";
import img11 from "../../img/works/luwai-6782-1743177831.webp";
import img12 from "../../img/works/Standard_house_Neros.jpg";

const galleryImages = [
  { id: 1, src: img1.src, title: "Проект 1" },
  { id: 2, src: img2.src, title: "Проект 2" },
  { id: 3, src: img3.src, title: "Проект 3" },
  { id: 4, src: img4.src, title: "Проект 4" },
  { id: 5, src: img5.src, title: "Проект 5" },
  { id: 6, src: img6.src, title: "Проект 6" },
  { id: 7, src: img7.src, title: "Проект 7" },
  { id: 8, src: img8.src, title: "Проект 8" },
  { id: 9, src: img9.src, title: "Проект 9" },
  { id: 10, src: img10.src, title: "Проект 10" },
  { id: 11, src: img11.src, title: "Проект 11" },
  { id: 12, src: img12.src, title: "Проект 12" },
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
    <section id="gallery" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-dark-surface relative bg-pattern-frame">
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
