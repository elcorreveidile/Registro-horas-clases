# CLM Horas - Sistema de Control Horario Docente

Sistema web para el control de horas docentes del Centro de Lenguas Modernas (CLM) de la Universidad de Granada.

## Características

- **Autenticación con Magic Links**: Sistema sin contraseñas
- **3 Roles**: Profesor, Administrador, Dirección
- **4 Categorías**: Docencia, Sustitución, Prueba de Nivel, Vigilancia de Examen
- **Dashboards especializados**: Vistas diferenciadas por rol
- **Diseño CLM/UGR**: Identidad visual institucional

## Instalación

```bash
npm install
npm run dev
```

## Variables de Entorno

Copiar `.env.example` a `.env.local` y configurar:
- `DATABASE_URL`: PostgreSQL connection string
- `NEXTAUTH_URL`: URL del sitio
- `NEXTAUTH_SECRET`: Secret para NextAuth
- `RESEND_API_KEY`: API key de Resend para emails
- `EMAIL_FROM`: Email remitente

## Base de Datos

```bash
npx prisma migrate dev
npx prisma db seed
```

## Stack

- Next.js 15 + TypeScript
- PostgreSQL + Prisma
- NextAuth.js v5
- Tailwind CSS

---

**[|] CLM Horas**
