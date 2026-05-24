import { auth } from "@/lib/auth/auth-options"
import { redirect } from "next/navigation"

export default async function ProfesorPage() {
  const session = await auth()
  if (!session?.user) redirect("/login")

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-4">Bienvenido, {session.user.nombre}</h1>
      <div className="bg-white p-6 rounded border">
        <p className="text-gray-600">Sistema de fichaje listo para usar.</p>
        <p className="text-sm mt-2">Rol: {session.user.rol}</p>
      </div>
    </div>
  )
}
