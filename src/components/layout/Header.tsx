"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import CTAButton from "../ui/CTAButton";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#about", label: "О нас" },
    { href: "#projects", label: "Проекты" },
    { href: "#calculator", label: "Калькулятор" },
    { href: "#advantages", label: "Преимущества" },
    { href: "#gallery", label: "Галерея" },
    { href: "#region", label: "Регион" },
    { href: "#reviews", label: "Отзывы" },
    { href: "#faq", label: "FAQ" },
    { href: "#contacts", label: "Контакты" },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-beige/95 backdrop-blur-sm border-b border-line py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-6">
          <a
            href="#"
            className={`flex items-center gap-3 flex-shrink-0 ${isScrolled ? "text-black" : "text-white"}`}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <img src="/images/logo_2.png" alt="УралСтройДерево" className="h-20 w-auto" />
          </a>

          <nav className="hidden md:flex items-center gap-6 ml-auto">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`${isScrolled ? "text-black" : "text-white"} hover:text-accent font-medium transition-colors text-sm uppercase tracking-widest`}
              >
                {item.label}
              </a>
            ))}
            <CTAButton variant="primary" onClick={() => handleNavClick("#contact")}>
              Консультация
            </CTAButton>
          </nav>

          <button
            className={`md:hidden p-2 ${isScrolled ? "text-black" : "text-white"}`}
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-64 sm:w-72 bg-beige shadow-xl z-50 p-4 sm:p-6 border-l border-line"
            >
              <div className="flex justify-end mb-8">
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="text-black font-medium py-3 border-b border-line hover:text-accent transition-colors text-base uppercase tracking-widest"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-4">
                  <CTAButton
                    variant="primary"
                    className="w-full"
                    onClick={() => handleNavClick("#contact")}
                  >
                    Консультация
                  </CTAButton>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
