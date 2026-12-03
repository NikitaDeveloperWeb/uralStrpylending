"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Eye, EyeOff, Trash2, LogOut, Mail, Phone, User, MessageSquare, Calendar } from "lucide-react";

type Submission = {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
  status: string;
};

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("admin_auth");
    if (saved === "true") {
      setIsAuthenticated(true);
    }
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

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      new: "bg-blue-500/20 text-blue-400",
      read: "bg-yellow-500/20 text-yellow-400",
      contacted: "bg-green-500/20 text-green-400",
    };
    const labels: Record<string, string> = {
      new: "Новая",
      read: "Прочитана",
      contacted: "Связались",
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs ${colors[status] || colors.new}`}>
        {labels[status] || labels.new}
      </span>
    );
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
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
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
            {submissions.map((submission, index) => (
              <motion.div
                key={submission.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-[#212733] border border-[#2a3340] rounded-xl p-4 sm:p-6 hover:border-[#2a3340]/80 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#5ba3d9]/20 rounded-full flex items-center justify-center text-[#5ba3d9] font-medium">
                      {submission.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{submission.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-[#7a8494]">
                        <Calendar className="w-3 h-3" />
                        {formatDate(submission.createdAt)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(submission.status)}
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
                </div>

                {submission.message && (
                  <div className="flex items-start gap-2 text-sm bg-[#1a1f28] rounded-lg p-4">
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
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
