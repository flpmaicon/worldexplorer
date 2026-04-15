"use client";

import { useState } from "react";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import CountryCard, { Country } from "@/components/CountryCard";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState<Country | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    const trimmed = query.trim();
    if (!trimmed) return;

    setLoading(true);
    setError("");
    setCountry(null);

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      const res = await fetch(`${baseUrl}/translation/${encodeURIComponent(trimmed)}`);

      if (!res.ok) {
        setError("País não encontrado. Verifique o nome e tente novamente.");
        return;
      }

      const data: Country[] = await res.json();
      setCountry(data[0]);
    } catch {
      setError("Erro ao conectar com a API. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-col items-center px-4 py-16 min-h-screen">
      <div className="mb-10 text-center">
        <h1 className="text-5xl font-extrabold text-white tracking-tight mb-2">
          🌍 WorldExplorer
        </h1>
        <p className="text-gray-400 text-lg">
          Explore informações sobre qualquer país do mundo
        </p>
      </div>

      <SearchBar
        value={query}
        onChange={setQuery}
        onSearch={handleSearch}
        loading={loading}
      />

      {error && (
        <p className="mt-6 text-red-400 bg-red-900/30 border border-red-700 px-4 py-3 rounded-xl">
          {error}
        </p>
      )}

      {country && (
        <div className="mt-10 w-full flex justify-center">
          <CountryCard country={country} />
        </div>
      )}

      <div className="mt-auto pt-16 text-gray-600 text-sm">
        <Link href="/sobre" className="hover:text-gray-400 transition">
          Sobre o projeto
        </Link>
      </div>
    </main>
  );
}
