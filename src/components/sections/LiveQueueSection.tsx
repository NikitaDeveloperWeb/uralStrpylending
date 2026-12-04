"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { CheckCircle, Circle, Loader } from "lucide-react";

type ProjectStage = {
  id: string;
  name: string;
  client: string;
  type: string;
  category?: string;
  stages?: {
    name: string;
    status: "completed" | "in_progress" | "pending";
    date?: string;
  }[];
};

const stageLabels: Record<string, string> = {
  completed: "Завершено",
  in_progress: "В процессе",
  pending: "Ожидает",
};

const stageColors: Record<string, string> = {
  completed: "text-accent",
  in_progress: "text-yellow-400",
  pending: "text-text-muted",
};

const stageBgColors: Record<string, string> = {
  completed: "bg-accent/20",
  in_progress: "bg-yellow-400/20",
  pending: "bg-text-muted/20",
};

type FilterType = "signed" | "in_production" | "in_installation" | "houses" | "other";

export default function LiveQueueSection() {
  const [projects, setProjects] = useState<ProjectStage[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterType>("signed");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch("https://uralstroysrm-rusakdeveloper.mia0.amvera.tech/api/projects");
        if (response.ok) {
          const data = await response.json();
          const projectsArray = Array.isArray(data) ? data : (data.data || []);
          setProjects(projectsArray);
        }
      } catch {
        // Если ошибка — просто показываем пустую секцию
      }
      setLoading(false);
    };

    fetchProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    // Фильтруем только проекты, которые НЕ завершены
    const activeProjects = projects.filter((p) => {
      if (!p.stages || p.stages.length === 0) return true;
      // Если все stages завершены - проект завершён, не показываем
      return p.stages.some((s) => s.status !== "completed");
    });
    
    const isSaunaType = (p: ProjectStage) => 
      p.type === "Баня" || p.type === "Дачный дом" || p.category === "sauna" || p.category === "house-small";
    
    const isHouseType = (p: ProjectStage) => 
      p.type === "Дом" || p.category === "house-big";
    
    switch (activeFilter) {
      case "signed":
        // Подписанные - бани со статусом "создан" (первый stage pending или нет stages)
        return activeProjects.filter((p) => {
          if (!isSaunaType(p)) return false;
          if (!p.stages || p.stages.length === 0) return true;
          // Если первый stage в статусе pending - проект подписан
          return p.stages[0].status === "pending";
        });
      
      case "in_production":
        // На производстве - бани, которые сейчас на производстве
        return activeProjects.filter((p) => {
          if (!isSaunaType(p)) return false;
          if (!p.stages || p.stages.length === 0) return false;
          // Ищем stage "производство" или "изготовление" со статусом in_progress
          return p.stages.some((s) => 
            (s.name.toLowerCase().includes("производство") || s.name.toLowerCase().includes("изготовл")) &&
            s.status === "in_progress"
          );
        });
      
      case "in_installation":
        // На монтаже - бани, которые сейчас на монтаже
        return activeProjects.filter((p) => {
          if (!isSaunaType(p)) return false;
          if (!p.stages || p.stages.length === 0) return false;
          // Ищем stage "монтаж" или "установка" со статусом in_progress
          return p.stages.some((s) => 
            (s.name.toLowerCase().includes("монтаж") || s.name.toLowerCase().includes("установк")) &&
            s.status === "in_progress"
          );
        });
      
      case "houses":
        // Дома - все большие дома, которые в работе
        return activeProjects.filter((p) => isHouseType(p));
      
      case "other":
        // Другое - всё остальное, что в работе
        return activeProjects.filter((p) => {
          if (isSaunaType(p) || isHouseType(p)) return false;
          return true;
        });
      
      default:
        return activeProjects;
    }
  }, [activeFilter, projects]);

  const filters: { key: FilterType; label: string; filterType: FilterType }[] = [
    { key: "signed", label: "Подписанные", filterType: "signed" },
    { key: "in_production", label: "На производстве", filterType: "in_production" },
    { key: "in_installation", label: "На монтаже", filterType: "in_installation" },
    { key: "houses", label: "Дома", filterType: "houses" },
    { key: "other", label: "Другое", filterType: "other" },
  ];

  const getProgress = (stages?: ProjectStage["stages"]) => {
    if (!stages || stages.length === 0) return 0;
    const completed = stages.filter((s) => s.status === "completed").length;
    return Math.round((completed / stages.length) * 100);
  };

  const getStageIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-accent" />;
      case "in_progress":
        return <Loader className="w-5 h-5 text-yellow-400 animate-spin" />;
      default:
        return <Circle className="w-5 h-5 text-text-muted" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 md:py-32 lg:py-40 bg-dark-surface relative bg-pattern-frame">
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
                      ? "bg-accent text-white shadow-lg shadow-accent/20"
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredProjects.map((project, index) => (
                  <ScrollAnimation key={project.id} delay={index * 0.1}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-dark-card border border-line rounded-xl p-6 hover:border-line/60 transition-all duration-300"
                    >
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-lg font-light text-white">{project.name}</h3>
                          <span className="text-xs text-text-muted uppercase tracking-wider">{project.type}</span>
                        </div>
                        <p className="text-sm text-text-muted mb-4">{project.client}</p>
                        
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-text-muted">Прогресс</span>
                          <span className="text-sm font-medium text-accent">{getProgress(project.stages)}%</span>
                        </div>
                        <div className="w-full bg-line rounded-full h-2">
                          <div
                            className="bg-accent h-2 rounded-full transition-all duration-500"
                            style={{ width: `${getProgress(project.stages)}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        {project.stages?.map((stage, stageIndex) => (
                          <div key={stageIndex} className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-0.5">
                              {getStageIcon(stage.status)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <p className={`text-sm font-light ${stageColors[stage.status]}`}>
                                  {stage.name}
                                </p>
                                {stage.date && (
                                  <span className="text-xs text-text-muted">{stage.date}</span>
                                )}
                              </div>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${stageBgColors[stage.status]} ${stageColors[stage.status]}`}>
                                {stageLabels[stage.status]}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </ScrollAnimation>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
