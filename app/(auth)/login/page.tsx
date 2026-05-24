"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"

export const dynamic = 'force-dynamic'

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await signIn("email-link", { email, redirect: false })
    setLoading(false)
    alert("Enlace enviado a " + email)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-clm-light">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold text-clm-red mb-4">CLM Horas</h1>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          className="w-full px-4 py-2 border rounded mb-4"
          required
        />
        <button type="submit" disabled={loading} className="btn-clm w-full">
          {loading ? "Enviando..." : "Enviar magic link"}
        </button>
      </form>
    </div>
  )
}
