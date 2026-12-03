"use client";

import { Home, ShieldCheck, TreeDeciduous, FileCheck } from "lucide-react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";


export default function AboutSection() {
  const stats = [
    { number: "150+", label: "бань построено" },
    { number: "12+", label: "лет опыта" },
    { number: "3", label: "года гарантии" },
    { number: "2", label: "дня монтаж" },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-gradient-light relative border-b border-[#e0e3e8] text-[#0f1419]">

      <div className="max-w-7xl xl:max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          <ScrollAnimation direction="left">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-light mb-6 sm:mb-8 tracking-tight text-[#0f1419]">
                О нас
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-[#4a5568] mb-4 sm:mb-6 leading-relaxed font-light">
                Строим тёплые бани с 2014 года. Во всех наших проектах сочетаем стиль,
                надежность и функциональность.
              </p>
              <p className="text-sm sm:text-base lg:text-lg text-[#4a5568] mb-8 sm:mb-12 leading-relaxed font-light">
                Скандинавские традиции строительства — это проверенные веками
                технологии, которые обеспечивают тепло, уют и долговечность
                ваших бань.
              </p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <FileCheck className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm text-[#4a5568] font-light">Сертифицированные материалы и технологии</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm text-[#4a5568] font-light">Гарантия 10 лет по договору</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-10">
                {stats.map((stat, index) => (
                  <ScrollAnimation key={stat.label} delay={index * 0.1}>
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-5xl font-light text-accent mb-1 sm:mb-2">
                        {stat.number}
                      </div>
                      <div className="text-[10px] sm:text-xs text-[#4a5568] uppercase tracking-wider">{stat.label}</div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation direction="right">
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <div className="h-48 sm:h-64 lg:h-96 bg-white border border-[#e0e3e8] overflow-hidden shadow-sm rounded-lg">
                <img
                  src="/img/works/banya_bg.jpg"
                  alt="О компании"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white p-4 sm:p-6 lg:p-8 border border-[#e0e3e8] shadow-sm rounded-lg">
                <TreeDeciduous className="w-7 h-7 sm:w-8 sm:h-8 text-accent mb-3 sm:mb-4" />
                <h3 className="text-base sm:text-lg font-light mb-2 text-[#0f1419]">
                  Экологичные материалы
                </h3>
                <p className="text-xs sm:text-sm text-[#4a5568] font-light leading-relaxed">
                  Используем только сертифицированную древесину и безопасные
                  утеплители
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 items-stretch">
                <div className="bg-[#f5f6f8] p-3 sm:p-5 lg:p-6 border border-[#e0e3e8] rounded-lg flex flex-col h-full">
                  <Home className="w-5 h-5 sm:w-6 sm:h-6 text-accent mb-2 sm:mb-3" />
                  <h4 className="font-light mb-1 text-xs sm:text-sm text-[#0f1419]">Тёплые бани</h4>
                  <p className="text-[11px] sm:text-xs text-[#5a6474] font-light">
                    Теплоизоляция до -40°C
                  </p>
                  <div className="flex-1" />
                </div>
                <div className="bg-[#f5f6f8] p-3 sm:p-5 lg:p-6 border border-[#e0e3e8] rounded-lg flex flex-col h-full">
                  <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-accent mb-2 sm:mb-3" />
                  <h4 className="font-light mb-1 text-xs sm:text-sm text-[#0f1419]">Гарантия</h4>
                  <p className="text-[11px] sm:text-xs text-[#5a6474] font-light">
                    10 лет на все конструкции
                  </p>
                  <div className="flex-1" />
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
