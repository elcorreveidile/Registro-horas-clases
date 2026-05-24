const { PrismaClient } = require("@prisma/client")
const prisma = new PrismaClient()

async function main() {
  await prisma.usuario.upsert({
    where: { email: "admin@clm.es" },
    update: {},
    create: { email: "admin@clm.es", nombre: "Admin", apellidos: "CLM", rol: "ADMIN", emailVerified: new Date() },
  })
  await prisma.usuario.upsert({
    where: { email: "direccion@clm.es" },
    update: {},
    create: { email: "direccion@clm.es", nombre: "Dirección", apellidos: "CLM", rol: "DIRECCION", emailVerified: new Date() },
  })
  await prisma.usuario.upsert({
    where: { email: "profesor@clm.es" },
    update: {},
    create: { email: "profesor@clm.es", nombre: "Juan", apellidos: "García", rol: "PROFESOR", emailVerified: new Date() },
  })
}

main().catch(console.error).finally(() => prisma.$disconnect())
