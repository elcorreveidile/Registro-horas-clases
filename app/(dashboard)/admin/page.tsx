import { auth } from "@/lib/auth/auth-options"
import { redirect } from "next/navigation"

export default async function AdminPage() {
  const session = await auth()
  if (!session?.user || session.user.rol !== "ADMIN") redirect("/login")

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-4">Panel de Administración</h1>
      <p className="text-gray-600">Bienvenido, {session.user.nombre}</p>
    </div>
  )
}
