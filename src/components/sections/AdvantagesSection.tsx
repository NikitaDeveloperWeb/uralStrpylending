"use client";

import { advantages } from "@/data/advantages";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

export default function AdvantagesSection() {
  return (
    <section id="advantages" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-background relative border-b border-line text-foreground">
      <div className="absolute top-0 left-0 right-0 h-px bg-line" />
      <div className="max-w-7xl xl:max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <SectionTitle
            title="Почему выбирают нас"
            subtitle="Строим тёплые бани и каркасные дома под ключ"
            dark={true}
          />
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {advantages.map((advantage, index) => (
            <ScrollAnimation key={advantage.title} delay={index * 0.1}>
              <div className="group p-4 sm:p-6 md:p-8 bg-background border border-line rounded-xl hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 flex flex-col h-full">
                <div className="w-10 h-10 sm:w-12 sm:h-12 mb-4 sm:mb-6 flex items-center justify-center bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <advantage.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <h3 className="text-base sm:text-lg font-medium mb-2 sm:mb-3 text-foreground">
                  {advantage.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-muted font-light leading-relaxed flex-1">
                  {advantage.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
