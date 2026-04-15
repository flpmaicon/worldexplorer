import Link from "next/link";

export default function SobrePage() {
  return (
    <main className="flex flex-col items-center px-4 py-16 min-h-screen">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 w-full max-w-xl shadow-lg">
        <h1 className="text-3xl font-bold text-white mb-6">Sobre o Projeto</h1>

        <div className="space-y-4 text-sm">
          <div>
            <span className="text-gray-400">Nome do aluno:</span>
            <p className="text-white font-semibold mt-1">Felipe Maicon Barbier Lameira</p>
          </div>
          <div>
            <span className="text-gray-400">Matrícula:</span>
            <p className="text-white font-semibold mt-1">2411560991013</p>
          </div>
          <div>
            <span className="text-gray-400">Curso:</span>
            <p className="text-white font-semibold mt-1">
              Tecnologia em Análise e Desenvolvimento de Sistemas
            </p>
          </div>
          <div>
            <span className="text-gray-400">Sobre o projeto:</span>
            <p className="text-white mt-1 leading-relaxed">
              O WorldExplorer é um portal de consulta de países desenvolvido com
              Next.js 14 e App Router. A aplicação consome a RestCountries API
              para exibir informações detalhadas sobre qualquer país do mundo,
              como capital, população, idiomas, moedas e fusos horários.
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="mt-8 inline-block w-full text-center py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-sm font-semibold transition"
        >
          ← Voltar para a página principal
        </Link>
      </div>
    </main>
  );
}
