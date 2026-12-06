"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { Loader, Hammer, Truck, ClipboardCheck } from "lucide-react";

type ApiProject = {
  id: number;
  name: string;
  type: string;
  status: string;
  lifecycleStage: string | null;
  lifecycleStartedAt: string | null;
  shippingWaitingAt: string | null;
  installationStartedAt: string | null;
  installationCompletedAt: string | null;
  address: string;
  [key: string]: unknown;
};

type FilterType = "signed" | "in_production" | "in_installation" | "houses";

function isCompleted(api: ApiProject) {
  return (
    api.status === "завершён" ||
    api.lifecycleStage === "completed" ||
    !!api.installationCompletedAt
  );
}

function getCurrentStage(api: ApiProject) {
  if (isCompleted(api)) {
    return null;
  }

  if (api.installationStartedAt) {
    return {
      label: "На монтаже",
      icon: <Hammer className="w-4 h-4" />,
      color: "text-accent",
      bg: "bg-accent/10 border-accent/30",
    };
  }

  if (api.shippingWaitingAt) {
    return {
      label: "Ожидает доставки",
      icon: <Truck className="w-4 h-4" />,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10 border-yellow-400/30",
    };
  }

  if (api.lifecycleStartedAt) {
    return {
      label: "На производстве",
      icon: <Loader className="w-4 h-4 animate-spin" />,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10 border-yellow-400/30",
    };
  }

  return {
    label: "Подписан",
    icon: <ClipboardCheck className="w-4 h-4" />,
    color: "text-accent",
    bg: "bg-accent/10 border-accent/30",
  };
}

function isSaunaType(type: string) {
  return (
    type === "баня" ||
    type === "Баня" ||
    type === "Баня/Гараж" ||
    type === "Дачный домик"
  );
}

function isHouseType(type: string) {
  return type === "Жилой дом";
}

export default function LiveQueueSection() {
  const [projects, setProjects] = useState<ApiProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterType>("signed");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(
          "https://uralstroysrm-rusakdeveloper.mia0.amvera.tech/api/projects"
        );
        if (response.ok) {
          const data = await response.json();
          const apiProjects: ApiProject[] = Array.isArray(data)
            ? data
            : data.data || [];
          setProjects(apiProjects);
        }
      } catch {
        // Если ошибка — просто показываем пустую секцию
      }
      setLoading(false);
    };

    fetchProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    // Фильтруем только не завершённые
    const activeProjects = projects.filter((p) => !isCompleted(p));

    switch (activeFilter) {
      case "signed":
        // Подписанные — статус "создан", lifecycleStage пуст
        return activeProjects.filter(
          (p) =>
            p.status === "создан" && !p.lifecycleStage && isSaunaType(p.type)
        );

      case "in_production":
        // На производстве — lifecycleStartedAt есть, но shippingWaitingAt и installationStartedAt нет
        return activeProjects.filter((p) => {
          if (!isSaunaType(p.type)) return false;
          return (
            p.lifecycleStartedAt &&
            !p.shippingWaitingAt &&
            !p.installationStartedAt
          );
        });

      case "in_installation":
        // На монтаже — installationStartedAt есть
        return activeProjects.filter((p) => {
          if (!isSaunaType(p.type)) return false;
          return !!p.installationStartedAt;
        });

      case "houses":
        // Дома — просто список активных
        return activeProjects.filter((p) => isHouseType(p.type));

      default:
        return activeProjects;
    }
  }, [activeFilter, projects]);

  const filters: { key: FilterType; label: string; filterType: FilterType }[] = [
    { key: "signed", label: "Подписанные", filterType: "signed" },
    { key: "in_production", label: "На производстве", filterType: "in_production" },
    { key: "in_installation", label: "На монтаже", filterType: "in_installation" },
    { key: "houses", label: "Дома", filterType: "houses" },
  ];

  return (
    <section id="live" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-transparent relative bg-pattern-frame">
      <div className="absolute top-0 left-0 right-0 h-px bg-line" />
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <ScrollAnimation>
          <SectionTitle
            title="Живая очередь"
            subtitle="Отслеживайте статус ваших проектов в реальном времени"
          />
        </ScrollAnimation>

        {loading ? (
          <div className="text-center py-20">
            <Loader className="w-8 h-8 text-accent animate-spin mx-auto mb-4" />
            <p className="text-text-muted">Загрузка проектов...</p>
          </div>
        ) : (
          <div className="space-y-10">
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {filters.map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.filterType)}
                  className={`px-4 sm:px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeFilter === filter.filterType
                      ? "bg-accent text-background shadow-lg shadow-accent/20"
                      : "bg-dark-card text-text-muted border border-line hover:border-accent hover:text-accent"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            {filteredProjects.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-text-muted">Проектов в этой категории暂时 нет</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProjects.map((project, index) => {
                  const stage = getCurrentStage(project);
                  const isHouse = isHouseType(project.type);

                  return (
                    <ScrollAnimation key={project.id} delay={index * 0.1}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-dark-card border border-line rounded-xl p-6 hover:border-line/60 transition-all duration-300"
                      >
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="text-lg font-light text-foreground">
                              {project.name}
                            </h3>
                            <span className="text-xs text-text-muted uppercase tracking-wider">
                              {project.type}
                            </span>
                          </div>
                          <p className="text-sm text-text-muted mb-4">
                            {project.address}
                          </p>
                        </div>

                        {stage && (
                          <div
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${stage.bg} ${stage.color}`}
                          >
                            {stage.icon}
                            <span className="text-sm font-medium">
                              {stage.label}
                            </span>
                          </div>
                        )}

                        {!isHouse && !stage && (
                          <div className="text-sm text-text-muted">
                            Ожидает начала работ
                          </div>
                        )}
                      </motion.div>
                    </ScrollAnimation>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
