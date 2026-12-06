import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const VKIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12.785 16.241s.288-.032.436-.194c.136-.148.132-.427.132-.427s-.02-1.304.587-1.496c.598-.19 1.368 1.26 2.184 1.818.616.42 1.084.328 1.084.328l2.178-.03s1.14-.07.599-.964c-.044-.073-.314-.661-1.618-1.869-1.366-1.265-1.183-1.06.462-3.246.999-1.33 1.398-2.142 1.273-2.489-.12-.331-.857-.244-.857-.244l-2.453.015s-.182-.025-.317.056c-.132.079-.217.263-.217.263s-.39 1.038-.91 1.92c-1.098 1.862-1.537 1.96-1.716 1.844-.416-.27-.312-1.085-.312-1.663 0-1.81.275-2.565-.535-2.762-.269-.065-.467-.108-1.154-.115-.881-.009-1.627.003-2.05.21-.282.138-.5.444-.367.462.164.021.535.1.732.368.254.346.245 1.12.245 1.12s.146 2.129-.34 2.392c-.333.18-.79-.187-1.772-1.865-.502-.859-.882-1.81-.882-1.81s-.073-.18-.204-.277c-.158-.117-.38-.154-.38-.154l-2.33.015s-.35.01-.478.162c-.114.135-.009.414-.009.414s1.838 4.3 3.92 6.467c1.907 1.987 4.073 1.857 4.073 1.857h.982z"/></svg>
);

const InstagramIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-line">
      <div className="max-w-7xl mx-auto px-5 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/images/logo_2.png" alt="УралСтройДерево" className="h-10 sm:h-12 w-auto" />
            </div>
            <p className="text-text-muted font-light leading-relaxed mb-4">
              Строим тёплые бани и каркасные дома по скандинавским
              технологиям в Златоусте и Челябинской области.
            </p>
            <p className="text-xs text-text-muted font-light mb-4">
              ООО «УралСтройДерево»<br />
              ИНН: 7415109022<br />
              ОГРН: 1227400046797<br />
              КПП: 741501001
            </p>
            <p className="text-xs text-text-muted font-light">
              г. Златоуст, пр. Мира, 20-г
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium uppercase tracking-widest mb-6 text-accent">Навигация</h4>
            <ul className="space-y-3">
              {[
                { href: "#about", label: "О нас" },
                { href: "#projects", label: "Проекты" },
                { href: "#calculator", label: "Калькулятор" },
                { href: "#advantages", label: "Преимущества" },
                { href: "#gallery", label: "Галерея" },
                { href: "#region", label: "Регион" },
                { href: "#reviews", label: "Отзывы" },
                { href: "#faq", label: "FAQ" },
                { href: "#contacts", label: "Контакты" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-text-muted hover:text-accent transition-colors font-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium uppercase tracking-widest mb-6 text-accent">Контакты</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                <span className="text-text-muted font-light">
                  Златоуст, пр. Мира, 20-г, центральный вход, рынок «Гостиный Двор»
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <a
                  href="tel:+79514347744"
                  className="text-text-muted hover:text-accent transition-colors font-light"
                >
                  +7 (951) 434-77-44
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <a
                  href="mailto:uralstroyderevo@gmail.com"
                  className="text-text-muted hover:text-accent transition-colors font-light"
                >
                  uralstroyderevo@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <a
            href="https://vk.ru/ysd74"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-line flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-colors"
          >
            <VKIcon />
          </a>
          <a
            href="https://www.instagram.com/uralstroywood"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-line flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-colors"
          >
            <InstagramIcon />
          </a>
        </div>

        <div className="border-t border-line mt-12 pt-8">
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <Link href="/privacy" className="text-xs text-text-muted hover:text-accent transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/offer" className="text-xs text-text-muted hover:text-accent transition-colors">
              Публичная оферта
            </Link>
          </div>
          <p className="text-center text-text-muted font-light text-sm">
            © {currentYear} УралСтройДерево. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
