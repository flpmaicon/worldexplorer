import Link from "next/link";

export interface Country {
  name: {
    official: string;
    common: string;
  };
  capital?: string[];
  population: number;
  region: string;
  subregion?: string;
  flag: string;
  flags: {
    svg: string;
    alt?: string;
  };
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol: string }>;
  timezones?: string[];
}

interface CountryCardProps {
  country: Country;
  detailed?: boolean;
}

export default function CountryCard({ country, detailed = false }: CountryCardProps) {
  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => `${c.name} (${c.symbol})`)
        .join(", ")
    : "N/A";

  const timezones = country.timezones?.join(", ") ?? "N/A";

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 w-full max-w-xl shadow-lg">
      {/* Bandeira */}
      <div className="flex items-center gap-4 mb-5">
        <img
          src={country.flags.svg}
          alt={country.flags.alt ?? `Bandeira de ${country.name.official}`}
          width={120}
          className="rounded-md border border-gray-600 shadow"
        />
        <div>
          <span className="text-5xl">{country.flag}</span>
        </div>
      </div>

      {/* Dados principais */}
      <h2 className="text-2xl font-bold text-white mb-1">{country.name.official}</h2>
      <p className="text-gray-400 text-sm mb-4">{country.name.common}</p>

      <div className="space-y-2 text-sm">
        <Row label="Capital" value={country.capital?.[0] ?? "N/A"} />
        <Row label="População" value={country.population.toLocaleString("pt-BR")} />
        <Row label="Região" value={country.region} />

        {detailed && (
          <>
            <Row label="Sub-região" value={country.subregion ?? "N/A"} />
            <Row label="Idiomas" value={languages} />
            <Row label="Moedas" value={currencies} />
            <Row label="Fusos horários" value={timezones} />
          </>
        )}
      </div>

      {/* Link para página dedicada (somente no card resumido) */}
      {!detailed && (
        <Link
          href={`/pais/${encodeURIComponent(country.name.common.toLowerCase())}`}
          className="mt-5 inline-block w-full text-center py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-sm font-semibold transition"
        >
          Ver detalhes completos →
        </Link>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <span className="text-gray-400 w-32 shrink-0">{label}:</span>
      <span className="text-white">{value}</span>
    </div>
  );
}
