"use client";

import { useState, useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  tweets,
  getSentimentStats,
  getRequiresAttention,
  getTweetsByDate,
  getCategoryStats,
  reportMetadata,
  Tweet,
} from "@/data/tweets";

const COLORS = {
  positive: "#10B981",
  negative: "#EF4444",
  neutral: "#6B7280",
};

const SENTIMENT_LABELS = {
  positive: "Positivo",
  negative: "Negativo",
  neutral: "Neutro",
};

export default function Dashboard() {
  const [filter, setFilter] = useState<"all" | "positive" | "negative" | "neutral">("all");
  const [showAttentionOnly, setShowAttentionOnly] = useState(false);

  const stats = useMemo(() => getSentimentStats(), []);
  const requiresAttention = useMemo(() => getRequiresAttention(), []);
  const dateData = useMemo(() => getTweetsByDate(), []);
  const categoryData = useMemo(() => getCategoryStats().slice(0, 8), []);

  const pieData = [
    { name: "Positivo", value: stats.positive, color: COLORS.positive },
    { name: "Negativo", value: stats.negative, color: COLORS.negative },
    { name: "Neutro", value: stats.neutral, color: COLORS.neutral },
  ];

  const filteredTweets = useMemo(() => {
    let result = tweets;
    if (filter !== "all") {
      result = result.filter((t) => t.sentiment === filter);
    }
    if (showAttentionOnly) {
      result = result.filter((t) => t.requiresAttention);
    }
    return result;
  }, [filter, showAttentionOnly]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getSentimentBadge = (sentiment: Tweet["sentiment"]) => {
    const colors = {
      positive: "bg-green-100 text-green-800 border-green-200",
      negative: "bg-red-100 text-red-800 border-red-200",
      neutral: "bg-gray-100 text-gray-800 border-gray-200",
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${colors[sentiment]}`}>
        {SENTIMENT_LABELS[sentiment]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Social Listening Dashboard</h1>
                <p className="text-slate-500 text-sm">Monitoreo de menciones de Platzi en Twitter/X</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Reporte generado</p>
              <p className="text-sm font-medium text-slate-700">
                {new Date(reportMetadata.generatedAt).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Executive Summary */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Resumen Ejecutivo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Total Menciones</p>
                  <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Periodo: {reportMetadata.periodStart} - {reportMetadata.periodEnd}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Positivos</p>
                  <p className="text-3xl font-bold text-green-600">{stats.positive}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-green-600 mt-2">
                {((stats.positive / stats.total) * 100).toFixed(1)}% del total
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Negativos</p>
                  <p className="text-3xl font-bold text-red-600">{stats.negative}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-red-600 mt-2">
                {((stats.negative / stats.total) * 100).toFixed(1)}% del total
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Requieren Atención</p>
                  <p className="text-3xl font-bold text-amber-600">{requiresAttention.length}</p>
                </div>
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-amber-600 mt-2">Tweets con respuesta sugerida</p>
            </div>
          </div>
        </section>

        {/* Charts Section */}
        <section className="mb-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sentiment Pie Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Distribución de Sentimiento</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Timeline Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Timeline de Menciones</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dateData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} tickFormatter={(v) => v.slice(5)} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="positive" name="Positivo" fill={COLORS.positive} stackId="a" />
                  <Bar dataKey="neutral" name="Neutro" fill={COLORS.neutral} stackId="a" />
                  <Bar dataKey="negative" name="Negativo" fill={COLORS.negative} stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Top Categorías</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={150} />
                  <Tooltip />
                  <Bar dataKey="value" name="Menciones" fill="#6366f1" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Tweets Table */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h3 className="text-lg font-semibold text-slate-800">Detalle de Menciones</h3>
              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showAttentionOnly}
                    onChange={(e) => setShowAttentionOnly(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                  />
                  <span className="text-sm text-slate-600">Solo requieren atención</span>
                </label>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-500">Filtrar:</span>
                  <div className="flex rounded-lg overflow-hidden border border-slate-200">
                    {(["all", "positive", "negative", "neutral"] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                          filter === f
                            ? f === "all"
                              ? "bg-slate-800 text-white"
                              : f === "positive"
                              ? "bg-green-600 text-white"
                              : f === "negative"
                              ? "bg-red-600 text-white"
                              : "bg-gray-600 text-white"
                            : "bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {f === "all" ? "Todos" : SENTIMENT_LABELS[f]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Autor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Tweet
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Sentimiento
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Fecha
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTweets.map((tweet) => (
                  <tr
                    key={tweet.id}
                    className={`hover:bg-slate-50 transition-colors ${
                      tweet.requiresAttention ? "bg-amber-50/50" : ""
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center text-slate-600 font-semibold text-sm">
                          {tweet.displayName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 text-sm">{tweet.displayName}</p>
                          <p className="text-slate-500 text-xs">@{tweet.username}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-md">
                      <p className="text-sm text-slate-700 line-clamp-2">{tweet.text}</p>
                      <p className="text-xs text-slate-400 mt-1">{tweet.category}</p>
                      {tweet.suggestedResponse && (
                        <details className="mt-2">
                          <summary className="text-xs text-amber-600 cursor-pointer hover:text-amber-700 font-medium">
                            Ver respuesta sugerida
                          </summary>
                          <p className="text-xs text-slate-600 mt-2 p-3 bg-amber-50 rounded-lg border border-amber-100">
                            {tweet.suggestedResponse}
                          </p>
                        </details>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {getSentimentBadge(tweet.sentiment)}
                        {tweet.requiresAttention && (
                          <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" title="Requiere atención"></span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">
                      {formatDate(tweet.date)}
                    </td>
                    <td className="px-6 py-4">
                      <a
                        href={tweet.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        <span>Ver tweet</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <p className="text-sm text-slate-500">
              Mostrando {filteredTweets.length} de {stats.total} menciones
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-slate-400">
          <p>
            Dashboard de Social Listening para Platzi • Generado automáticamente •{" "}
            {new Date(reportMetadata.generatedAt).toLocaleString("es-ES")}
          </p>
        </footer>
      </main>
    </div>
  );
}
