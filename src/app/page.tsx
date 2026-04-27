"use client";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState<string>("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async () => {
    if (!text) return;

    setLoading(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      try {
        const parsed = JSON.parse(data.result);
        setResult(parsed);
      } catch {
        setResult(data.result);
      }
    } catch (error) {
      setResult("Error al analizar el caso");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black px-6 font-sans">
      <h1 className="text-5xl font-extrabold text-center mb-8 bg-gradient-to-r from-green-500 to-green-700 bg-clip-text text-transparent">AI Ticket Analyzer</h1>

      <textarea
        rows={6}
        className="w-full mb-3 p-4 bg-black text-white border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 placeholder-gray-400"
        placeholder="Escribí el caso..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button 
        onClick={handleSubmit} 
        disabled={loading} 
        className="cursor-pointer bg-green-600 hover:bg-green-700 active:scale-95 text-white font-semibold py-2 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Analizando..." : "Analizar"}
      </button>

      {result && (
        <div className="mt-6 bg-zinc-900 border border-white/10 p-5 rounded-xl shadow-md text-white">
          <p><strong className="text-green-500">Categoría:</strong> {result.categoria}</p>
          <p>
            <strong className="text-green-500">Prioridad:</strong>{" "}
            <span
              className={
                result.prioridad === "Alta"
                  ? "text-red-400 font-semibold"
                  : result.prioridad === "Media"
                  ? "text-yellow-400 font-semibold"
                  : "text-green-400 font-semibold"
              }
            >
              {result.prioridad}
            </span>
          </p>
          <p><strong className="text-green-500">Problema:</strong> {result.datos_clave?.problema}</p>
          <p><strong className="text-green-500">Sentimiento:</strong> {result.datos_clave?.sentimiento}</p>
          <p><strong className="text-green-500">Urgencia:</strong> {result.datos_clave?.urgencia}</p>
          <p><strong className="text-green-500">Siguiente paso:</strong> {result.siguiente_paso}</p>
        </div>
      )}
    </main>
  );
}