import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-clm-light">
      <div className="container max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold text-clm-red mb-4">CLM Horas</h1>
        <p className="text-xl text-clm-gray mb-8">Sistema de Control de Horas Docentes</p>
        <Link href="/login" className="btn-clm inline-block">Acceder</Link>
      </div>
    </div>
  )
}
