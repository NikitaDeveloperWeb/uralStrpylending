"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

const videos = [
  { id: 1, src: "/videos/19045207902917.mp4", title: "Обзор строительства" },
  { id: 2, src: "/videos/19561794374348.mp4", title: "Процесс сборки" },
  { id: 3, src: "/videos/20017396910789.mp4", title: "Готовый объект" },
];

export default function VideoSection() {
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-28 md:py-36 bg-gradient-to-b from-background via-dark-card/20 to-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl xl:max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <ScrollAnimation>
          <SectionTitle
            title="Видеообзоры"
            subtitle="Посмотрите, как мы строим бани и каркасные дома"
            dark={true}
          />
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {videos.map((video, index) => (
            <ScrollAnimation key={video.id} delay={index * 0.1}>
              <div
                className="group relative aspect-[4/3] bg-white rounded-2xl overflow-hidden border border-line shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/10 transition-all duration-500 cursor-pointer"
                onClick={() => setPlayingVideo(video.id)}
              >
                <video
                  src={video.src}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  muted
                  loop
                  preload="metadata"
                  onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
                  onMouseLeave={(e) => (e.target as HTMLVideoElement).pause()}
                  suppressHydrationWarning
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-white/95 rounded-full flex items-center justify-center shadow-lg shadow-black/20 backdrop-blur-sm"
                  >
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 text-accent ml-1" fill="currentColor" fillOpacity={0.15} />
                  </motion.div>
                </div>

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white text-sm sm:text-base font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {video.title}
                  </p>
                </div>

                {/* Accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {playingVideo !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 sm:p-12"
            onClick={() => setPlayingVideo(null)}
          >
            <button
              onClick={() => setPlayingVideo(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10 p-2"
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
                <video
                  src={videos.find((v) => v.id === playingVideo)?.src}
                  autoPlay
                  controls
                  className="w-full"
                />
              </div>
              <p className="text-center text-white/40 mt-4 text-sm">
                {videos.find((v) => v.id === playingVideo)?.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
