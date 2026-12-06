"use client";

import { TreeDeciduous, Layout, Wrench, ShieldCheck } from "lucide-react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

const features = [
  {
    icon: TreeDeciduous,
    title: "Более 15 лет",
    description: "опыта строительства",
  },
  {
    icon: Layout,
    title: "Работаем по типовым и индивидуальным проектам",
    description: "",
  },
  {
    icon: Wrench,
    title: "Установим в любое труднодоступное место",
    description: "",
  },
  {
    icon: ShieldCheck,
    title: "Гарантия 3 года",
    description: "",
  },
];

export default function TopBarSection() {
  return (
    <section className="bg-background border-b border-line">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 md:gap-8">
          {features.map((feature, index) => (
            <ScrollAnimation key={feature.title} delay={index * 0.1}>
              <div
                className={`flex items-center gap-4 py-4 ${
                  index < features.length - 1
                    ? "md:border-r border-line pr-8 md:pr-0"
                    : ""
                } ${index === 0 ? "pl-8 md:pl-12" : ""}`}
              >
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-accent/10 rounded-lg">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-foreground leading-tight">
                    {feature.title}
                  </h3>
                  {feature.description && (
                    <p className="text-xs text-text-muted mt-1">
                      {feature.description}
                    </p>
                  )}
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
