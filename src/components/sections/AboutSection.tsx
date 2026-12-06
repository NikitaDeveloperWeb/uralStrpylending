"use client";

import { ShieldCheck, TreeDeciduous, ThermometerSnowflake } from "lucide-react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

export default function AboutSection() {
  const stats = [
    { number: "800+", label: "сооружений построено" },
    { number: "15+", label: "лет опыта" },
    { number: "3", label: "года гарантии" },
    { number: "100+", label: "домов построено" },
  ];

  const features = [
    {
      icon: TreeDeciduous,
      title: "Экологичные материалы",
      description: "Используем только сертифицированную древесину и безопасные утеплители",
    },
    {
      icon: ThermometerSnowflake,
      title: "Тёплые бани",
      description: "3 года на все конструкции",
    },
    {
      icon: ShieldCheck,
      title: "Гарантия",
      description: "3 года на все конструкции",
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-dark-surface relative border-b border-line text-foreground">
      <div className="max-w-7xl xl:max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20">
            {/* Left: text + stats */}
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-6 sm:mb-8 tracking-tight text-foreground">
                О нас
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-foreground mb-4 sm:mb-6 leading-relaxed font-light">
                Более 15 лет помогаем создавать пространства, в которые хочется возвращаться.
                За это время построили уже более 800 сооружений — каркасные дома и бани,
                беседки, бытовки и другие изделия из дерева. Работаем как с типовыми, так
                и с индивидуальными проектами.
              </p>
              <p className="text-sm sm:text-base lg:text-lg text-foreground mb-4 sm:mb-6 leading-relaxed font-light">
                Строим под ключ — от консультации и подготовки проекта до изготовления,
                доставки, монтажа и сдачи готового объекта. Возможно поэтапное строительство,
                чтобы вы могли распределить затраты и двигаться к своей мечте в удобном темпе.
              </p>
              <p className="text-sm sm:text-base lg:text-lg text-foreground mb-4 sm:mb-6 leading-relaxed font-light">
                Мы гибко подходим к каждому заказу и внимательно относимся к пожеланиям клиентов.
                Подбираем оптимальные материалы, комплектацию и планировку, чтобы сделать
                строительство понятным, комфортным и доступным.
              </p>
              <p className="text-sm sm:text-base lg:text-lg text-foreground mb-8 sm:mb-12 leading-relaxed font-light">
                Наша задача — помочь каждому создать своё место для жизни, отдыха и тёплых
                встреч с близкими.
              </p>

              <div className="space-y-3 mb-8 sm:mb-12">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm text-text-muted font-light">Сертифицированные материалы и технологии</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm text-text-muted font-light">Гарантия 3 года по договору</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                {stats.map((stat, index) => (
                  <ScrollAnimation key={stat.label} delay={index * 0.1}>
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-light text-accent mb-1 sm:mb-2">
                        {stat.number}
                      </div>
                      <div className="text-[10px] sm:text-xs text-text-muted uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>

            {/* Right: image + feature cards */}
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <div className="h-64 sm:h-80 lg:h-[28rem] bg-background border border-line overflow-hidden shadow-sm rounded-lg">
                <img
                  src="/img/works/banya_bg.jpg"
                  alt="О компании"
                  className="w-full h-full object-cover"
                />
              </div>

              {features.map((feature, index) => (
                <ScrollAnimation key={feature.title} delay={index * 0.1}>
                  <div className="bg-white p-4 sm:p-6 lg:p-8 border border-line shadow-sm rounded-lg">
                    <feature.icon className="w-7 h-7 sm:w-8 sm:h-8 text-accent mb-3 sm:mb-4" />
                    <h3 className="text-base sm:text-lg font-medium mb-2 text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-muted font-light leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
