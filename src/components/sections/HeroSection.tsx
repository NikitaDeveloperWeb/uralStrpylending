"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";

export default function HeroSection() {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToCalculator = () => {
    const element = document.querySelector("#calculator");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] sm:min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/bg.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70" />

      <div className="relative z-10 px-5 sm:px-6 lg:px-12 py-16 sm:py-24 text-left w-full">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg text-white/80 mb-4 sm:mb-6 tracking-wide font-medium flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
          Строим по Челябинской области с 2011 года
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-9xl font-light text-white mb-6 sm:mb-8 leading-tight tracking-tight"
        >
          Каркасные дома
          <br />
          и бани <span className="text-accent">под ключ</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-white mb-8 sm:mb-12 max-w-2xl font-light leading-relaxed"
        >
          Строим тёплые бани и каркасные дома в Златоусте
          с скандинавским качеством и вниманием к деталям
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 max-w-2xl"
        >
          <CTAButton variant="primary" onClick={scrollToCalculator}>
            Рассчитать стоимость
          </CTAButton>
          <CTAButton variant="secondary" className="px-8 py-4 sm:px-10 sm:py-5 text-base sm:text-xl" onClick={scrollToProjects}>
            Смотреть проекты
          </CTAButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 sm:bottom-12 md:bottom-24 left-1/2 transform -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-accent/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
