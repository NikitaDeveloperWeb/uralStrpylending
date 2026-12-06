"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, X, ArrowRight } from "lucide-react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import SectionTitle from "@/components/ui/SectionTitle";

const articles = [
  {
    id: 1,
    title: "Как выбрать каркасную баню: 5 ключевых критериев",
    excerpt: "Рассказываем, на что обратить внимание при выборе каркасной бани — от толщины стен до типа утеплителя. Поможем не ошибиться с выбором.",
    content: "При выборе каркасной бани обратите внимание на пять ключевых параметров. Во-первых — толщина стен. Оптимальный пирог включает 200 мм минеральной ваты для Челябинской области. Во-вторых — тип утеплителя. Минеральная вата не горит и дышит, в отличие от пенополистирола. В-третьих — пароизоляция. Правильный монтаж отражающего слоя сохранит тепло и защитит конструкцию. В-четвёртых — качество древесины. Сосна или ель хвойных пород — лучший выбор для каркаса. В-пятых — производитель. Опыт работы от 10 лет гарантирует качество сборки и материалов.",
    category: "Баня",
    date: "15 ноября 2024",
    readTime: "5 мин",
    image: "/img/works/2х3.jpg",
  },
  {
    id: 2,
    title: "Каркасный дом vs дом из бруса: что выбрать?",
    excerpt: "Сравниваем два популярных типа строительства — плюсы и минусы, сроки, стоимость и долговечность. Поможем принять правильное решение.",
    content: "Каркасные дома строятся за 1–2 месяца, дома из бруса — от 3 месяцев. Стоимость каркасного дома на 30–40% ниже. При этом каркасный дом прогревается быстрее и требует меньше энергии на отопление. Дом из бруса выглядит солиднее, но требует усадки до 6 месяцев перед внутренней отделкой. Оба типа домов при правильном строительстве служат 50+ лет. Каркасный дом легче — подходит для любых грунтов. Брус даёт лучшую звукоизоляцию и атмосферу натурального дерева. Выбор зависит от бюджета, сроков и личных предпочтений.",
    category: "Дом",
    date: "28 октября 2024",
    readTime: "7 мин",
    image: "/img/works/barnhoue.jpg",
  },
  {
    id: 3,
    title: "Теплоизоляция бани: от -10°C до -40°C",
    excerpt: "Как правильно утеплить каркасную баню, чтобы она держала тепло даже в суровые морозы. Разбираем материалы и технологии.",
    content: "Правильная теплоизоляция — залог комфортной бани. Начните с фундамента — используйте экструдированный пенополистирол (ЭППС) под подошвой. Стены утепляйте минеральной ватой плотностью 50–60 кг/м³ толщиной от 200 мм. Не забудьте про вентиляционный зазор 20–30 мм между утеплителем и обшивкой. Парную изолируйте фольгированным пароизолятором с проклейкой стыков. Пол — ЭППС 150 мм + стяжка. Крыша — 250 мм утеплителя с вентиляцией. При таком пироге баня держит тепло даже при -40°C на улице.",
    category: "Баня",
    date: "10 октября 2024",
    readTime: "6 мин",
    image: "/img/works/4х4_ver.jpg",
  },
];

export default function ArticlesSection() {
  const [selectedArticle, setSelectedArticle] = useState<typeof articles[0] | null>(null);

  return (
    <section className="py-20 sm:py-28 md:py-36 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl xl:max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <ScrollAnimation>
          <SectionTitle
            title="Полезные статьи"
            subtitle="Советы по выбору и строительству каркасных бань и домов"
            dark={true}
          />
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {articles.map((article, index) => (
            <ScrollAnimation key={article.id} delay={index * 0.1}>
              <article
                onClick={() => setSelectedArticle(article)}
                className="group bg-white border border-line rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-accent/10 transition-all duration-500 cursor-pointer flex flex-col h-full"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-accent/90 text-white text-xs font-medium rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-text-muted mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-medium text-foreground mb-2 leading-snug">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-text-muted font-light leading-relaxed flex-1">
                    {article.excerpt}
                  </p>

                  {/* Read more */}
                  <div className="flex items-center gap-2 mt-4 text-accent text-sm font-medium">
                    <span>Читать далее</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            </ScrollAnimation>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl w-[60%] max-h-[85vh] shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal image */}
              <div className="relative h-[28rem] sm:h-[32rem] flex-shrink-0 overflow-hidden">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Close button */}
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <X className="w-5 h-5 text-foreground" />
                </button>

                {/* Category */}
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-accent/90 text-white text-xs font-medium rounded-full">
                    {selectedArticle.category}
                  </span>
                </div>
              </div>

              {/* Modal content */}
              <div className="p-6 sm:p-8 overflow-y-auto" style={{ maxHeight: "calc(85vh - 32rem)" }}>
                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-text-muted mb-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedArticle.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedArticle.readTime}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-medium text-foreground mb-4 leading-snug">
                  {selectedArticle.title}
                </h2>

                {/* Content */}
                <p className="text-sm sm:text-base text-foreground font-light leading-relaxed">
                  {selectedArticle.content}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
