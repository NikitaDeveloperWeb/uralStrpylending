"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

export default function ContactsSection() {
  return (
    <section id="contacts" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-dark-surface relative bg-pattern-frame">
      <div className="absolute top-0 left-0 right-0 h-px bg-line" />
      <div className="max-w-7xl xl:max-w-7xl mx-auto px-6 sm:px-8">
        <ScrollAnimation>
          <SectionTitle
            title="Контакты"
            subtitle="Свяжитесь с нами любым удобным способом"
          />
        </ScrollAnimation>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <ScrollAnimation direction="left">
            <div className="space-y-5 sm:space-y-8 lg:space-y-10">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xs uppercase tracking-widest mb-2 text-text-muted">Адрес</h3>
                  <p className="font-light text-foreground text-sm sm:text-base">
                    Златоуст, пр. Мира, 20-г, центральный вход, рынок «Гостиный Двор»
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xs uppercase tracking-widest mb-2 text-text-muted">Телефон</h3>
                  <a
                    href="tel:+79514347744"
                    className="font-light text-foreground hover:text-accent transition-colors text-sm sm:text-base"
                  >
                    +7 (951) 434-77-44
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xs uppercase tracking-widest mb-2 text-text-muted">Email</h3>
                  <a
                    href="mailto:uralstroyderevo@gmail.com"
                    className="font-light text-foreground hover:text-accent transition-colors text-sm sm:text-base"
                  >
                    uralstroyderevo@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xs uppercase tracking-widest mb-2 text-text-muted">График работы</h3>
                  <p className="font-light text-foreground text-sm sm:text-base leading-relaxed">
                    Ежедневно: 10:00 - 17:00
                    <br />
                    Обед: 14:00 - 15:00
                  </p>
                </div>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation direction="right">
            <div className="h-56 sm:h-72 lg:h-96 bg-dark-card border border-line overflow-hidden rounded-lg">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=59.710729%2C55.111330&z=17&l=map&pt=59.710729%2C55.111330%2Cpm2rdm"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Карта расположения компании"
              ></iframe>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
