"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";
import type { Project } from "@/data/projects";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

type FilterType = "all" | "signed" | "in_production" | "in_installation" | "houses" | "other";

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    let filtered: Project[];
    
    switch (activeFilter) {
      case "signed":
      case "in_production":
      case "in_installation":
        // Подписанные, На производстве, На монтаже — бани и дачные дома
        filtered = projects.filter((p) => p.category === "sauna" || p.category === "house-small");
        break;
      case "houses":
        // Дома — большие дома
        filtered = projects.filter((p) => p.category === "house-big");
        break;
      case "other":
        // Другое — всё остальное
        filtered = projects.filter((p) => p.category === "other");
        break;
      default:
        // Все проекты
        const order: Record<string, number> = { sauna: 0, "house-big": 1, "house-small": 2, other: 3 };
        filtered = [...projects].sort((a, b) => (order[a.category] ?? 9) - (order[b.category] ?? 9));
    }
    
    return filtered;
  }, [activeFilter]);

  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: "Все" },
    { key: "signed", label: "Подписанные" },
    { key: "in_production", label: "На производстве" },
    { key: "in_installation", label: "На монтаже" },
    { key: "houses", label: "Дома" },
    { key: "other", label: "Другое" },
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("ru-RU").format(price) + " ₽";
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = "";
  };

  const nextImage = () => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % filteredProjects.length : null
    );
  };

  const prevImage = () => {
    setLightboxIndex((prev) =>
      prev !== null
        ? (prev - 1 + filteredProjects.length) % filteredProjects.length
        : null
    );
  };

  return (
    <section id="projects" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-dark-surface relative bg-pattern-frame">
      <div className="absolute top-0 left-0 right-0 h-px bg-line" />
      <div className="max-w-7xl xl:max-w-7xl mx-auto px-6 sm:px-8">
        <ScrollAnimation>
          <SectionTitle
            title="Наши проекты"
            subtitle="Бани и каркасные дома для вашего участка"
          />
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 lg:mb-14">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 sm:px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter.key
                    ? "bg-accent text-white shadow-lg shadow-accent/20"
                    : "bg-dark-card text-text-muted border border-line hover:border-accent hover:text-accent"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </ScrollAnimation>

        {filteredProjects.length === 0 ? (
          <p className="text-text-muted text-center py-16">Нет проектов в этой категории</p>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group"
                >
                  <div
                    className="relative h-64 sm:h-80 md:h-96 bg-dark-card mb-3 sm:mb-4 overflow-hidden border border-line group-hover:border-accent transition-colors duration-300 rounded-xl cursor-pointer"
                    onClick={() => openLightbox(index)}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openLightbox(index);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-white text-sm hover:bg-white/30 transition-colors"
                      >
                        <Maximize2 className="w-4 h-4" />
                        <span>Развернуть</span>
                      </button>
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-light mb-1 sm:mb-2 text-foreground">{project.title}</h3>
                  <p className="text-xs sm:text-sm text-text-muted mb-3 sm:mb-4 font-light line-clamp-2 leading-relaxed">{project.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-line">
                    <span className="text-accent font-light text-lg">{formatPrice(project.price)}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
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
              className="absolute top-6 right-6 text-white hover:text-accent transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 sm:left-8 text-white hover:text-accent transition-colors z-10 p-2"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl max-h-[90vh] w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-dark-card/95 backdrop-blur-sm rounded-2xl overflow-hidden border border-line/30 shadow-2xl">
                <div className="flex flex-col lg:flex-row">
                  {/* Изображение */}
                  <div className="lg:w-3/5 xl:w-2/5 bg-black/20 flex items-center justify-center p-4 sm:p-6">
                    <img
                      src={filteredProjects[lightboxIndex].image}
                      alt={filteredProjects[lightboxIndex].title}
                      className="w-full max-h-[50vh] lg:max-h-[70vh] object-contain rounded-lg"
                    />
                  </div>
                  
                  {/* Описание */}
                  <div className="lg:w-2/5 xl:w-3/5 p-6 sm:p-8 flex flex-col">
                    <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin">
                      <h3 className="text-2xl sm:text-3xl font-light text-white mb-4">{filteredProjects[lightboxIndex].title}</h3>
                      
                      <div className="mb-6">
                        <div className="text-3xl font-light text-accent mb-1">
                          {formatPrice(filteredProjects[lightboxIndex].price)}
                        </div>
                        <div className="text-xs text-text-muted uppercase tracking-wider">Стартовая цена</div>
                      </div>
                      
                      <div className="border-t border-line pt-6">
                        <h4 className="text-sm font-medium text-white/80 uppercase tracking-wider mb-4">Описание</h4>
                        <div className="text-white/90 text-sm sm:text-base leading-relaxed space-y-3">
                          {filteredProjects[lightboxIndex].description.split('\n').filter(Boolean).map((paragraph, idx) => (
                            <p key={idx} className="font-light">{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={closeLightbox}
                      className="mt-6 w-full py-3 bg-accent/10 border border-accent/30 text-accent rounded-lg hover:bg-accent/20 transition-colors text-sm font-medium uppercase tracking-wider"
                    >
                      Закрыть
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 sm:right-8 text-white hover:text-accent transition-colors z-10 p-2"
            >
              <ChevronRight className="w-10 h-10" />
            </button>

            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white/60 text-sm">
              {lightboxIndex + 1} / {filteredProjects.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
