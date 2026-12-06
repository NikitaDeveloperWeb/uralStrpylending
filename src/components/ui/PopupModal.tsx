"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle } from "lucide-react";

export default function PopupModal() {
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    agree: false,
    agreePrivacy: false,
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const dismissed = sessionStorage.getItem("popup_dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 10000);
      return () => clearTimeout(timer);
    }
  }, []);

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
      setError("Введите ваше имя");
      return false;
    }
    if (!formData.phone.trim()) {
      setError("Введите номер телефона");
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
    if (formData.website.trim() !== "") return false;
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
          agree: false,
          agreePrivacy: false,
          website: "",
        });
        setTimeout(() => {
          setVisible(false);
          sessionStorage.setItem("popup_dismissed", "1");
        }, 3000);
      } else {
        setError("Ошибка отправки. Попробуйте позже.");
      }
    } catch {
      setError("Ошибка сети. Попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setVisible(false);
    sessionStorage.setItem("popup_dismissed", "1");
  };

  return (
    <AnimatePresence>
      {visible && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center min-h-[400px] p-8"
              >
                <div className="text-center">
                  <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
                  <h3 className="text-2xl font-light mb-2 text-foreground">
                    Заявка отправлена!
                  </h3>
                  <p className="text-text-muted">
                    Мы свяжемся с вами в ближайшее время
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Форма */}
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-light mb-2 text-foreground">
                    Получить консультацию
                  </h3>
                  <p className="text-sm text-text-muted mb-6">
                    Оставьте заявку и мы перезвоним вам в течение 15 минут
                  </p>

                  {error && (
                    <div className="text-red-500 text-sm mb-4">{error}</div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ваше имя *"
                        required
                        className="w-full px-4 py-3 border border-line rounded-lg focus:border-accent text-foreground placeholder-text-muted font-light transition-colors"
                      />
                    </div>

                    <div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Телефон *"
                        required
                        className="w-full px-4 py-3 border border-line rounded-lg focus:border-accent text-foreground placeholder-text-muted font-light transition-colors"
                      />
                    </div>

                    <div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email (необязательно)"
                        className="w-full px-4 py-3 border border-line rounded-lg focus:border-accent text-foreground placeholder-text-muted font-light transition-colors"
                      />
                    </div>

                    {/* Honeypot */}
                    <div className="hidden">
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        onChange={handleChange}
                        value={formData.website}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-start gap-2 text-xs text-text-muted cursor-pointer">
                        <input
                          type="checkbox"
                          name="agree"
                          checked={formData.agree}
                          onChange={handleChange}
                          required
                          className="w-4 h-4 mt-0.5 accent-accent"
                        />
                        <span>
                          Даю согласие на обработку персональных данных *
                        </span>
                      </label>
                      <label className="flex items-start gap-2 text-xs text-text-muted cursor-pointer">
                        <input
                          type="checkbox"
                          name="agreePrivacy"
                          checked={formData.agreePrivacy}
                          onChange={handleChange}
                          required
                          className="w-4 h-4 mt-0.5 accent-accent"
                        />
                        <span>
                          Ознакомлен с{" "}
                          <a
                            href="/privacy"
                            className="text-accent underline"
                          >
                            политикой конфиденциальности
                          </a>{" "}
                          *
                        </span>
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-accent text-background py-3 rounded-lg font-light hover:bg-accent-light transition-colors disabled:opacity-50"
                    >
                      {isSubmitting ? "Отправка..." : "Отправить заявку"}
                    </button>
                  </form>
                </div>

                {/* Изображение */}
                <div className="relative hidden md:block">
                  <img
                    src="/img/works/banya_bg.jpg"
                    alt="Наша баня"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-white text-lg font-light">
                      Баня, в которой дышится легко
                    </p>
                    <p className="text-white/80 text-sm mt-1">
                      Строим с 2011 года
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
