# Spezia Salde

Monorepo del sitio de Spezia Salde, broker inmobiliario y de seguros en Córdoba, Argentina.

## Etapa actual

MVP visual de la Home. Solo se trabaja el frontend. El backend, la base de datos, Cloudinary y la autenticación quedan para después de validar la Home con el cliente.

## Estructura

```
spezia-salde/
├── frontend/    Next.js + TypeScript + Tailwind
├── backend/     Java + Spring Boot (más adelante)
└── README.md
```

## Frontend

```bash
cd frontend
npm run dev
```

La app queda en [http://localhost:3000](http://localhost:3000).

La referencia visual de la Home está en `frontend/public/reference/home-reference.png`. El logo real (`spezia-logo.png`) todavía no está en el repositorio.

## Decisiones técnicas

- Frontend: Next.js, TypeScript, App Router, Tailwind CSS. Deploy previsto en Vercel.
- Backend futuro: Java + Spring Boot, PostgreSQL, Cloudinary, Spring Security. Deploy previsto en Railway.
