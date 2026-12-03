import {
  Shield,
  Clock,
  Leaf,
  Award,
  Ruler,
  Heart,
  type LucideIcon,
} from "lucide-react";

export interface Advantage {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const advantages: Advantage[] = [
  {
    icon: Shield,
    title: "Гарантия",
    description:
      "10 лет на все конструкции",
  },
  {
    icon: Clock,
    title: "Сроки от 25 дней",
    description:
      "Строим быстро без потери качества. Средняя баня готова за 25-45 дней.",
  },
  {
    icon: Leaf,
    title: "Экологичные материалы",
    description:
      "Используем только сертифицированную древесину и безопасные утеплители",
  },
  {
    icon: Award,
    title: "Скандинавское качество",
    description:
      "Применяем проверенные скандинавские технологии, адаптированные под суровый климат Урала.",
  },
  {
    icon: Ruler,
    title: "Индивидуальный проект",
    description:
      "Разрабатываем проекты бань с учётом ваших пожеланий, особенностей участка и бюджета.",
  },
  {
    icon: Heart,
    title: "Теплоизоляция",
    description:
      " выдерживает температуру от -10°C до -40°C",
  },
];
