"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { MapPin, Truck, Clock, Phone } from "lucide-react";

const cities = [
  "Челябинск",
  "Златоуст",
  "Копейск",
  "Миасс",
  "Магнитогорск",
  "Троицк",
  "Карабаш",
  "Сатка",
  "Аша",
  "Южноуральск",
  "Еманжелинск",
  "Нагайбак",
];

const features = [
  {
    icon: MapPin,
    title: "Весь регион",
    description: "Работаем по всей Челябинской области — от крупных городов до небольших посёлков",
  },
  {
    icon: Truck,
    title: "Доставка",
    description: "Собственная логистика — доставляем материалы и готовые объекты точно в срок",
  },
  {
    icon: Clock,
    title: "Быстрые сроки",
    description: "Строим бани за 2–4 недели, каркасные дома за 1–2 месяца без потери качества",
  },
  {
    icon: Phone,
    title: "Консультация",
    description: "Бесплатная консультация и выезд на участок для расчёта стоимости",
  },
];

export default function RegionSection() {
  return (
    <section id="region" className="py-20 sm:py-28 md:py-36 bg-gradient-to-b from-background via-dark-card/20 to-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl xl:max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <ScrollAnimation>
          <SectionTitle
            title="Работаем по Челябинской области"
            subtitle="Строим бани и каркасные дома в Златоусте, Челябинске и по всему региону"
            dark={true}
          />
        </ScrollAnimation>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {features.map((feature, index) => (
            <ScrollAnimation key={feature.title} delay={index * 0.1}>
              <div className="group p-6 sm:p-8 bg-white border border-line rounded-2xl hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 text-center">
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-accent/10 rounded-xl group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-base sm:text-lg font-medium mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-muted font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Cities */}
        <ScrollAnimation delay={0.3}>
          <div className="bg-white border border-line rounded-2xl p-8 sm:p-10 md:p-12">
            <h3 className="text-lg sm:text-xl font-medium text-center mb-8 text-foreground">
              Города и посёлки
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {cities.map((city) => (
                <span
                  key={city}
                  className="px-4 py-2 bg-dark-card/50 border border-line rounded-full text-sm text-text-muted hover:text-accent hover:border-accent/50 transition-colors cursor-default"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
