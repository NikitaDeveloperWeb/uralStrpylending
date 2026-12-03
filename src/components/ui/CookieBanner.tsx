"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell } from "lucide-react";
import Link from "next/link";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookie-accepted");
    const declined = localStorage.getItem("cookie-declined");
    
    if (!accepted && !declined) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie-accepted", "true");
    setIsVisible(false);
    setShowSettings(false);
  };

  const declineCookies = () => {
    localStorage.setItem("cookie-declined", "true");
    setIsVisible(false);
    setShowSettings(false);
  };

  const closeBanner = () => {
    setIsVisible(false);
    setShowSettings(false);
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && !showSettings && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t border-line"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                <div className="flex items-center gap-3 text-sm text-text-muted font-light text-center sm:text-left">
                  <Bell className="w-5 h-5 text-accent flex-shrink-0" />
                  <p>
                    Мы используем файлы cookie для улучшения работы сайта.{" "}
                    <Link
                      href="/privacy#cookies"
                      className="text-accent hover:underline"
                    >
                      Подробнее
                    </Link>
                  </p>
                </div>
                <div className="flex gap-3 flex-shrink-0">
                  <button
                    onClick={declineCookies}
                    className="px-5 py-2 bg-transparent border border-line text-text-muted text-sm hover:border-accent hover:text-accent transition-colors"
                  >
                    Отклонить
                  </button>
                  <button
                    onClick={() => setShowSettings(true)}
                    className="px-5 py-2 bg-transparent border border-line text-text-muted text-sm hover:border-accent hover:text-accent transition-colors"
                  >
                    Настроить
                  </button>
                  <button
                    onClick={acceptCookies}
                    className="px-6 py-2 bg-accent text-white text-sm font-medium hover:bg-accent/90 transition-colors"
                  >
                    Принять
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center p-4"
            onClick={() => setShowSettings(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-background border border-line rounded-2xl p-6 sm:p-8 w-full max-w-lg mb-4 sm:mb-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-light text-white">Настройка cookie</h3>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-text-muted hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
                  <div>
                    <div className="text-white text-sm font-medium">Необходимые</div>
                    <div className="text-text-muted text-xs mt-1">
                      Обязательны для работы сайта
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full">
                    Всегда включены
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
                  <div>
                    <div className="text-white text-sm font-medium">Аналитические</div>
                    <div className="text-text-muted text-xs mt-1">
                      Помогают улучшить работу сайта
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
                  <div>
                    <div className="text-white text-sm font-medium">Маркетинговые</div>
                    <div className="text-text-muted text-xs mt-1">
                      Используются для показа релевантной рекламы
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={declineCookies}
                  className="flex-1 py-3 bg-transparent border border-line text-text-muted hover:border-accent hover:text-accent transition-colors text-sm"
                >
                  Сохранить выбор
                </button>
                <button
                  onClick={acceptCookies}
                  className="flex-1 py-3 bg-accent text-white hover:bg-accent/90 transition-colors text-sm font-medium"
                >
                  Принять все
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
