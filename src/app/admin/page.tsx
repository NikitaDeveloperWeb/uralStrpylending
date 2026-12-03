"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Eye, EyeOff, Trash2, LogOut, Mail, Phone, User, MessageSquare, Calendar, Clock, AlertCircle } from "lucide-react";

type Submission = {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
  viewedAt: string | null;
  status: string;
};

type Urgency = "critical" | "warning" | "normal" | "old";

function getUrgency(createdAt: string, viewedAt: string | null): Urgency {
  const now = Date.now();
  const created = new Date(createdAt).getTime();
  const age = now - created;
  const minutes = age / (1000 * 60);

  if (viewedAt) return "normal";

  if (minutes < 5) return "critical";
  if (minutes < 15) return "warning";
  if (minutes < 30) return "normal";

  return "old";
}

function getUrgencyStyles(urgency: Urgency) {
  const styles: Record<Urgency, { border: string; bg: string; badge: string; icon: string }> = {
    critical: {
      border: "border-red-500/50",
      bg: "bg-red-500/5",
      badge: "bg-red-500/20 text-red-400 animate-pulse",
      icon: "text-red-400",
    },
    warning: {
      border: "border-yellow-500/50",
      bg: "bg-yellow-500/5",
      badge: "bg-yellow-500/20 text-yellow-400",
      icon: "text-yellow-400",
    },
    normal: {
      border: "border-blue-500/50",
      bg: "bg-blue-500/5",
      badge: "bg-blue-500/20 text-blue-400",
      icon: "text-blue-400",
    },
    old: {
      border: "border-gray-500/30",
      bg: "bg-gray-500/5",
      badge: "bg-gray-500/20 text-gray-400",
      icon: "text-gray-400",
    },
  };
  return styles[urgency];
}

function getUrgencyLabel(urgency: Urgency): string {
  const labels: Record<Urgency, string> = {
    critical: "Срочно!",
    warning: "Внимание",
    normal: "Новая",
    old: "Ожидает",
  };
  return labels[urgency];
}

function formatRelativeTime(dateString: string): string {
  const now = Date.now();
  const date = new Date(dateString).getTime();
  const diff = now - date;
  
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 1) return "Только что";
  if (minutes < 60) return `${minutes} мин. назад`;
  if (hours < 24) return `${hours} ч. назад`;
  return `${days} дн. назад`;
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const saved = localStorage.getItem("admin_auth");
    if (saved === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  // Обновляем время каждую минуту для пересчёта срочности
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const fetchSubmissions = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/send-contact?password=${process.env.NEXT_PUBLIC_ADMIN_PASSWORD}`);
      if (response.ok) {
        const data = await response.json();
        setSubmissions(data);
      } else {
        setError("Ошибка загрузки данных");
      }
    } catch {
      setError("Ошибка подключения");
    }
    setLoading(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      localStorage.setItem("admin_auth", "true");
      setIsAuthenticated(true);
      fetchSubmissions();
    } else {
      setError("Неверный пароль");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Удалить эту заявку?")) return;
    try {
      await fetch(`/api/send-contact?password=${process.env.NEXT_PUBLIC_ADMIN_PASSWORD}&id=${id}`, {
        method: "DELETE",
      });
      setSubmissions(submissions.filter((s) => s.id !== id));
      setSelectedSubmission(null);
    } catch {
      setError("Ошибка удаления");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#1a1f28] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-[#212733] border border-[#2a3340] rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[#5ba3d9]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-[#5ba3d9]" />
              </div>
              <h1 className="text-2xl font-light text-white mb-2">Админ-панель</h1>
              <p className="text-sm text-[#7a8494]">УралСтройДерево</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm text-[#7a8494] mb-2">Пароль доступа</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-[#1a1f28] border border-[#2a3340] rounded-lg text-white pr-12 focus:border-[#5ba3d9] focus:outline-none transition-colors"
                    placeholder="Введите пароль"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a8494] hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="text-red-400 text-sm text-center">{error}</div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-[#5ba3d9] text-white rounded-lg hover:bg-[#5ba3d9]/90 transition-colors font-medium"
              >
                Войти
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a1f28]">
      {/* Header */}
      <header className="bg-[#212733] border-b border-[#2a3340]">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-light text-white">Заявки</h1>
              <p className="text-sm text-[#7a8494]">{submissions.length} всего</p>
            </div>
            <button
              onClick={() => {
                localStorage.removeItem("admin_auth");
                setIsAuthenticated(false);
                setPassword("");
                setSubmissions([]);
              }}
              className="flex items-center gap-2 px-4 py-2 text-[#7a8494] hover:text-white transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Выйти</span>
            </button>
          </div>

          {/* Статистика */}
          <div className="flex gap-3 flex-wrap">
            {(["critical", "warning", "normal", "old"] as Urgency[]).map((urgency) => {
              const count = submissions.filter((s) => getUrgency(s.createdAt, s.viewedAt) === urgency).length;
              if (count === 0) return null;
              const colors = {
                critical: "bg-red-500/20 text-red-400 border-red-500/30",
                warning: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
                normal: "bg-blue-500/20 text-blue-400 border-blue-500/30",
                old: "bg-gray-500/20 text-gray-400 border-gray-500/30",
              };
              const labels = {
                critical: "Срочно (<5 мин)",
                warning: "Внимание (<15 мин)",
                normal: "Новая (<30 мин)",
                old: "Ожидает (>30 мин)",
              };
              return (
                <div key={urgency} className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${colors[urgency]}`}>
                  {labels[urgency]}: {count}
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-20 text-[#7a8494]">Загрузка...</div>
        ) : submissions.length === 0 ? (
          <div className="text-center py-20">
            <Mail className="w-16 h-16 text-[#2a3340] mx-auto mb-4" />
            <p className="text-[#7a8494]">Заявок пока нет</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {submissions.map((submission, index) => {
              const urgency = getUrgency(submission.createdAt, submission.viewedAt);
              const styles = getUrgencyStyles(urgency);

              return (
                <motion.div
                  key={submission.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-[#212733] border ${styles.border} ${styles.bg} rounded-xl p-4 sm:p-6 transition-all duration-300`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${urgency === 'critical' ? 'bg-red-500/30 text-red-400' : urgency === 'warning' ? 'bg-yellow-500/30 text-yellow-400' : 'bg-[#5ba3d9]/20 text-[#5ba3d9]'}`}>
                        {submission.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-white font-medium">{submission.name}</h3>
                        <div className="flex items-center gap-3 text-sm">
                          <div className="flex items-center gap-1 text-[#7a8494]">
                            <Calendar className="w-3 h-3" />
                            {formatDate(submission.createdAt)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className={`w-3 h-3 ${styles.icon}`} />
                            <span className={styles.icon}>{formatRelativeTime(submission.createdAt)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${styles.badge}`}>
                        {urgency === 'critical' && <AlertCircle className="w-3 h-3 inline mr-1" />}
                        {getUrgencyLabel(urgency)}
                      </span>
                      <button
                        onClick={() => handleDelete(submission.id)}
                        className="p-2 text-[#7a8494] hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-[#5ba3d9] flex-shrink-0" />
                      <a href={`tel:${submission.phone}`} className="text-white hover:text-[#5ba3d9] transition-colors">
                        {submission.phone}
                      </a>
                    </div>
                    {submission.email && (
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-[#5ba3d9] flex-shrink-0" />
                        <a href={`mailto:${submission.email}`} className="text-white hover:text-[#5ba3d9] transition-colors truncate">
                          {submission.email}
                        </a>
                      </div>
                    )}
                    {submission.viewedAt && (
                      <div className="flex items-center gap-2 text-sm text-[#7a8494]">
                        <Clock className="w-4 h-4 flex-shrink-0" />
                        <span>Просмотрена: {formatDate(submission.viewedAt)}</span>
                      </div>
                    )}
                  </div>

                  {submission.message && (
                    <div className="flex items-start gap-2 text-sm bg-[#1a1f28]/50 rounded-lg p-4">
                      <MessageSquare className="w-4 h-4 text-[#5ba3d9] flex-shrink-0 mt-0.5" />
                      <p className="text-[#d8dce4] font-light">{submission.message}</p>
                    </div>
                  )}

                  <div className="mt-4 flex gap-2">
                    <a
                      href={`tel:${submission.phone}`}
                      className="px-4 py-2 bg-[#5ba3d9]/10 border border-[#5ba3d9]/30 text-[#5ba3d9] rounded-lg hover:bg-[#5ba3d9]/20 transition-colors text-sm"
                    >
                      Позвонить
                    </a>
                    {submission.email && (
                      <a
                        href={`mailto:${submission.email}`}
                        className="px-4 py-2 bg-[#5ba3d9]/10 border border-[#5ba3d9]/30 text-[#5ba3d9] rounded-lg hover:bg-[#5ba3d9]/20 transition-colors text-sm"
                      >
                        Написать
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
