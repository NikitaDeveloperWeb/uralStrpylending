"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    agree: false,
    agreePrivacy: false,
    website: "", // Honeypot field for spam protection
  });
  const [hasChecked, setHasChecked] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasChecked) {
          const params = sessionStorage.getItem("calculator_params");
          if (params) {
            setFormData((prev) => ({ ...prev, message: params }));
            sessionStorage.removeItem("calculator_params");
            setHasChecked(true);
          }
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasChecked]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showConsent, setShowConsent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validate = () => {
    if (!formData.name.trim()) {
      setError("Пожалуйста, введите ваше имя");
      return false;
    }
    if (!formData.phone.trim()) {
      setError("Пожалуйста, введите номер телефона");
      return false;
    }
    if (!formData.agree) {
      setError("Необходимо согласие на обработку персональных данных");
      return false;
    }
    if (!formData.agreePrivacy) {
      setError("Необходимо согласие на обработку персональных данных");
      return false;
    }
    // Honeypot check - if website field is filled, it's a bot
    if (formData.website.trim() !== "") {
      return false; // Silently reject bot submissions
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/send-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          phone: "",
          email: "",
          message: "",
          agree: false,
          agreePrivacy: false,
          website: "",
        });
        sessionStorage.removeItem("calculator_params");
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        setError("Ошибка отправки. Пожалуйста, попробуйте позже.");
      }
    } catch {
      setError("Ошибка сети. Пожалуйста, попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-16 sm:py-24 md:py-32 lg:py-40 bg-transparent relative border-b border-line">
      <div className="max-w-7xl xl:max-w-7xl mx-auto px-6 sm:px-8">
        <ScrollAnimation>
          <SectionTitle
            title="Получить консультацию"
            subtitle="Оставьте заявку и мы свяжемся с вами в ближайшее время"
            dark={true}
          />
        </ScrollAnimation>
        <ScrollAnimation delay={0.2}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
            <div className="bg-background p-3 sm:p-6 md:p-8 lg:p-12 border border-line shadow-sm rounded-lg">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 sm:py-12"
              >
                <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-light mb-2 text-foreground">
                  Заявка отправлена!
                </h3>
                <p className="text-sm text-text-muted font-light">
                  Мы свяжемся с вами в ближайшее время
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                {error && (
                  <div className="text-red-400 text-sm font-light">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-3 text-foreground">
                      Имя <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-0 py-3 bg-transparent border-b border-line focus:border-accent text-foreground font-light transition-colors placeholder-text-muted"
                      placeholder="Ваше имя"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-3 text-foreground">
                      Телефон <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-0 py-3 bg-transparent border-b border-line focus:border-accent text-foreground font-light transition-colors placeholder-text-muted"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest mb-3 text-text-muted">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-0 py-3 bg-transparent border-b border-line focus:border-accent text-foreground font-light transition-colors placeholder-text-muted"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest mb-3 text-text-muted">
                    Сообщение
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-0 py-3 bg-transparent border-b border-line focus:border-accent text-foreground font-light transition-colors resize-none placeholder-text-muted"
                    placeholder="Опишите вашу баню или задайте вопрос"
                  ></textarea>
                </div>

                {/* Honeypot field - hidden from users, filled by bots */}
                <div className="absolute left-0 -translate-x-full">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    onChange={handleChange}
                    value={formData.website}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="agree"
                      checked={formData.agree}
                      onChange={handleChange}
                      id="agree"
                      required
                      className="w-5 h-5 sm:w-4 sm:h-4 mt-1 accent-accent flex-shrink-0"
                    />
                    <label htmlFor="agree" className="text-xs text-text-muted font-light">
                      Я даю согласие на обработку персональных данных{" "}
                      <button
                        type="button"
                        onClick={() => setShowConsent(true)}
                        className="text-accent underline hover:text-accent-light"
                      >
                        в соответствии с согласием на обработку персональных данных
                      </button>
                    </label>
                  </div>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="agreePrivacy"
                      checked={formData.agreePrivacy}
                      onChange={handleChange}
                      id="agreePrivacy"
                      required
                      className="w-5 h-5 sm:w-4 sm:h-4 mt-1 accent-accent flex-shrink-0"
                    />
                    <label htmlFor="agreePrivacy" className="text-xs text-text-muted font-light">
                      Я ознакомлен(а) с{" "}
                      <button
                        type="button"
                        onClick={() => setShowPrivacy(true)}
                        className="text-accent underline hover:text-accent-light"
                      >
                        политикой конфиденциальности
                      </button>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-accent text-background py-4 font-light hover:bg-accent-light transition-colors disabled:opacity-50 text-sm sm:text-base"
                >
                  {isSubmitting ? "Отправка..." : "Отправить заявку"}
                </button>
              </form>
            )}
          </div>
          <div className="hidden lg:block">
              <img
                src="/img/works/bg_2.jpg"
                alt="Консультация"
                className="w-full h-full object-cover rounded-lg border border-line"
              />
            </div>
          </div>
        </ScrollAnimation>

        {/* Consent modal */}
        {showConsent && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
            onClick={() => setShowConsent(false)}
          >
            <div
              className="bg-background rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-medium text-foreground">
                  Согласие на обработку персональных данных
                </h2>
                <button
                  onClick={() => setShowConsent(false)}
                  className="text-text-muted hover:text-foreground text-2xl leading-none"
                >
                  ×
                </button>
              </div>
              <div className="space-y-4 text-sm text-text-muted font-light leading-relaxed">
                <p className="text-xs text-text-muted">
                  Редакция от 12 октября 2026 года
                </p>
                <p>
                  Ставя отдельную отметку в форме и отправляя заявку на сайте
                  «СБК МОДУЛЬ», я свободно, своей волей и в своём интересе даю
                  согласие оператору — ИП Равинскому Андрею Николаевичу (ИНН
                  531312758490, ОГРНИП 323530000004621) — на обработку
                  персональных данных, указанных мной в этой заявке.
                </p>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Какие данные и для чего</h3>
                  <p>
                    Согласие распространяется на имя, номер телефона, адрес
                    электронной почты (если указан), сведения о выбранном
                    изделии, варианте, количестве и месте доставки, комментарии,
                    а также данные в приложенном мной файле. Цель обработки —
                    принять заявку, связаться со мной, уточнить запрос и
                    подготовить ответ или коммерческое предложение.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Действия с данными</h3>
                  <p>
                    Разрешаю сбор, запись, систематизацию, накопление, хранение,
                    уточнение, извлечение, использование, передачу для обработки
                    лицам, обеспечивающим работу сайта и обработку заявки,
                    блокирование, удаление и уничтожение данных с использованием
                    средств автоматизации и без них, в объёме, необходимом для
                    указанной цели.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Срок действия и отзыв</h3>
                  <p>
                    Согласие действует до достижения цели обработки либо до его
                    отзыва, если дальнейшее хранение или обработка не требуются
                    по закону или для защиты прав оператора. Я могу отозвать
                    согласие, направив обращение на{' '}
                    <a href="mailto:sbk-modul@yandex.ru" className="text-accent underline">
                      sbk-modul@yandex.ru
                    </a>{' '}
                    или позвонив по номеру{' '}
                    <a href="tel:+79116358855" className="text-accent underline">
                      +7 (911) 635-88-55
                    </a>.
                    Отзыв может сделать невозможным дальнейшее рассмотрение
                    заявки.
                  </p>
                </div>
                <p className="text-xs text-text-muted">
                  Согласие не распространяется на рекламные и информационные
                  рассылки. Их отправка требует отдельного основания и отдельного
                  выбора пользователя.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Privacy modal */}
        {showPrivacy && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
            onClick={() => setShowPrivacy(false)}
          >
            <div
              className="bg-background rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-medium text-foreground">
                  Согласие на обработку персональных данных
                </h2>
                <button
                  onClick={() => setShowPrivacy(false)}
                  className="text-text-muted hover:text-foreground text-2xl leading-none"
                >
                  ×
                </button>
              </div>
              <div className="space-y-4 text-sm text-text-muted font-light leading-relaxed">
                <p className="text-xs text-text-muted">
                  Редакция от 12 октября 2026 года
                </p>
                <p>
                  Ставя отдельную отметку в форме и отправляя заявку на сайте
                  «СБК МОДУЛЬ», я свободно, своей волей и в своём интересе даю
                  согласие оператору — ИП Равинскому Андрею Николаевичу (ИНН
                  531312758490, ОГРНИП 323530000004621) — на обработку
                  персональных данных, указанных мной в этой заявке.
                </p>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Какие данные и для чего</h3>
                  <p>
                    Согласие распространяется на имя, номер телефона, адрес
                    электронной почты (если указан), сведения о выбранном
                    изделии, варианте, количестве и месте доставки, комментарии,
                    а также данные в приложенном мной файле. Цель обработки —
                    принять заявку, связаться со мной, уточнить запрос и
                    подготовить ответ или коммерческое предложение.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Действия с данными</h3>
                  <p>
                    Разрешаю сбор, запись, систематизацию, накопление, хранение,
                    уточнение, извлечение, использование, передачу для обработки
                    лицам, обеспечивающим работу сайта и обработку заявки,
                    ��локирование, удаление и уничтожение данных с использованием
                    средств автоматизации и без них, в объёме, необходимом для
                    указанной цели.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Срок действия и отзыв</h3>
                  <p>
                    Согласие действует до достижения цели обработки либо до его
                    отзыва, если дальнейшее хранение или обработка не требуются
                    по закону или для защиты прав оператора. Я могу отозвать
                    согласие, направив обращение на{' '}
                    <a href="mailto:sbk-modul@yandex.ru" className="text-accent underline">
                      sbk-modul@yandex.ru
                    </a>{" "}
                    или позвонив по номеру{' '}
                    <a href="tel:+79116358855" className="text-accent underline">
                      +7 (911) 635-88-55
                    </a>.
                    Отзыв может сделать невозможным дальнейшее рассмотрение
                    заявки.
                  </p>
                </div>
                <p className="text-xs text-text-muted">
                  Согласие не распространяется на рекламные и информационные
                  рассылки. Их отправка требует отдельного основания и отдельного
                  выбора пользователя.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Privacy modal */}
        {showPrivacy && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
            onClick={() => setShowPrivacy(false)}
          >
            <div
              className="bg-background rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-medium text-foreground">
                  Политика конфиденциальности
                </h2>
                <button
                  onClick={() => setShowPrivacy(false)}
                  className="text-text-muted hover:text-foreground text-2xl leading-none"
                >
                  ×
                </button>
              </div>
              <div className="space-y-4 text-sm text-text-muted font-light leading-relaxed">
                <p>
                  Оператор — ООО «УралСтройДерево» (ИНН 7415109022, ОГРН 1227400046797) —
                  обрабатывает персональные данные в соответствии с 152-ФЗ.
                </p>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Какие данные</h3>
                  <p>
                    Имя, телефон, email, сообщение, IP-адрес, cookie. Данные собираются
                    исключительно для обработки заявок и связи с пользователем.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Хранение и защита</h3>
                  <p>
                    Данные хранятся на серверах в РФ. Оператор принимает меры защиты:
                    HTTPS, firewall, ограничение доступа.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Права пользователя</h3>
                  <p>
                    Пользователь может потребовать уточнения, блокирования или удаления
                    данных, а также отозвать согласие, направив запрос на{' '}
                    <a href="mailto:uralstroyderevo@gmail.com" className="text-accent underline">
                      uralstroyderevo@gmail.com
                    </a>{" "}
                    или по телефону{' '}
                    <a href="tel:+79514347744" className="text-accent underline">
                      +7 (951) 434-77-44
                    </a>.
                  </p>
                </div>
                <p>
                  Полная версия политики:{' '}
                  <a href="/privacy" className="text-accent underline">
                    uralstroyderevo.ru/privacy
                  </a>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
