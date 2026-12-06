"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoplay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
  };

  const stopAutoplay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    startAutoplay();
    return stopAutoplay;
  }, []);

  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => setIsTransitioning(false), 400);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  const goTo = (index: number) => {
    setCurrentIndex(index);
    startAutoplay();
  };

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
    startAutoplay();
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    startAutoplay();
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "text-accent fill-accent" : "text-line"
            }`}
          />
        ))}
      </div>
    );
  };

  const currentReview = reviews[currentIndex];

  return (
    <section id="reviews" className="py-20 sm:py-28 md:py-36 bg-gradient-to-b from-background via-dark-card/30 to-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl xl:max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <ScrollAnimation>
          <SectionTitle
            title="Отзывы клиентов"
            subtitle="Что говорят о нас владельцы наших бань"
            dark={true}
          />
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="relative"
              >
                {/* Quote mark decoration */}
                <div className="absolute -top-6 -left-2 text-accent/10 text-[12rem] leading-none font-serif select-none pointer-events-none">
                  &ldquo;
                </div>

                {/* Main card */}
                <div className="relative bg-white border border-line rounded-2xl shadow-lg shadow-black/5 overflow-hidden">
                  {/* Accent line at top */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-light to-accent" />

                  <div className="p-8 sm:p-10 md:p-12">
                    <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
                      {/* Avatar */}
                      <div className="relative">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-accent to-accent-light rounded-2xl flex items-center justify-center text-background text-2xl sm:text-3xl font-medium flex-shrink-0 shadow-md shadow-accent/20">
                          {currentReview.name.charAt(0)}
                        </div>
                        {/* Online indicator */}
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full" />
                      </div>

                      {/* Info */}
                      <div className="flex-1 pt-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
                          <h4 className="text-xl sm:text-2xl font-medium text-foreground">
                            {currentReview.name}
                          </h4>
                          {renderStars(currentReview.rating)}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-muted">
                          <span className="flex items-center gap-1.5">
                            <svg
                              className="w-4 h-4 text-accent"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                              />
                            </svg>
                            {currentReview.projectType}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <svg
                              className="w-4 h-4 text-accent"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            {currentReview.date}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Review text */}
                    <div className="relative">
                      <div className="absolute -left-3 top-0 bottom-0 w-1 bg-accent/20 rounded-full" />
                      <p className="text-base sm:text-lg text-foreground font-light leading-relaxed pl-6 italic">
                        {currentReview.text}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation controls */}
            <div className="flex items-center justify-center gap-6 mt-10">
              <button
                onClick={prev}
                className="group p-3 border-2 border-line text-foreground hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300 rounded-xl"
                aria-label="Предыдущий отзыв"
              >
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
              </button>

              {/* Dots indicator */}
              <div className="flex items-center gap-2 bg-dark-card/50 px-4 py-2 rounded-full">
                {reviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goTo(index)}
                    className={`transition-all duration-300 rounded-full ${
                      index === currentIndex
                        ? "bg-accent w-8 h-2"
                        : "bg-line hover:bg-accent/40 w-2 h-2"
                    }`}
                    aria-label={`Отзыв ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="group p-3 border-2 border-line text-foreground hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300 rounded-xl"
                aria-label="Следующий отзыв"
              >
                <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Counter */}
            <div className="text-center mt-6 text-sm text-text-muted">
              <span className="font-medium text-foreground">{currentIndex + 1}</span>
              <span className="mx-2">/</span>
              <span>{reviews.length}</span>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
