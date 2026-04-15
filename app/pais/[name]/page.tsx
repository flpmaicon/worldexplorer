import Link from "next/link";
import CountryCard, { Country } from "@/components/CountryCard";

interface PageProps {
  params: Promise<{ name: string }>;
}

export default async function PaisPage({ params }: PageProps) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);

  let country: Country | null = null;
  let error = "";

  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    const res = await fetch(`${baseUrl}/name/${encodeURIComponent(decodedName)}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      error = "País não encontrado.";
    } else {
      const data: Country[] = await res.json();
      country = data[0];
    }
  } catch {
    error = "Erro ao carregar dados do país.";
  }

  return (
    <main className="flex flex-col items-center px-4 py-16 min-h-screen">
      <div className="w-full max-w-xl mb-6">
        <Link
          href="/"
          className="text-blue-400 hover:text-blue-300 transition text-sm"
        >
          ← Voltar para a busca
        </Link>
      </div>

      {error && (
        <p className="text-red-400 bg-red-900/30 border border-red-700 px-4 py-3 rounded-xl">
          {error}
        </p>
      )}

      {country && (
        <CountryCard country={country} detailed={true} />
      )}
    </main>
  );
}
