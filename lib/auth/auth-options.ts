import NextAuth from "next-auth"
import { prisma } from "@/lib/db/prisma"

async function sendVerificationRequest({ identifier, url }: { identifier: string; url: string }) {
  if (process.env.NODE_ENV === "production" && process.env.RESEND_API_KEY !== "re_dummy") {
    const { Resend } = await import("resend")
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: process.env.EMAIL_FROM || "CLM Horas <noreply@clm.es>",
      to: identifier,
      subject: "Enlace de acceso a CLM Horas",
      html: `<a href="${url}">Acceder a CLM Horas</a>`,
    })
  } else {
    console.log("🔗 Magic link:", url)
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  pages: { signIn: "/login" },
  providers: [{
    id: "email-link",
    name: "Email",
    type: "email",
    from: process.env.EMAIL_FROM,
    sendVerificationRequest,
  }],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const dbUser = await prisma.usuario.findUnique({
          where: { email: user.email! },
          select: { id: true, rol: true, nombre: true, apellidos: true },
        })
        if (dbUser) {
          token.id = dbUser.id
          token.rol = dbUser.rol
          token.nombre = dbUser.nombre
        }
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.rol = token.rol as string
        session.user.nombre = token.nombre as string
      }
      return session
    },
  },
})
