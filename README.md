# Starter: Front (React + Vite) + API (Node + Express) en Render

```
render-starter/
├─ render.yaml        # Blueprint: define los 2 servicios
├─ api/               # Backend Express (Web Service, plan free)
│  └─ src/{app,index,config}.js, routes/{health,items}.js
└─ web/               # Front React + Vite (Static Site, gratis)
   └─ src/{App.jsx, api.js, styles.css}
```

## 1. Probar en local
```bash
# Terminal 1
cd api && npm install && npm run dev      # http://localhost:3000
# Terminal 2
cd web && npm install && npm run dev      # http://localhost:5173
```

## 2. Desplegar en Render (cuenta free)
1. Sube la carpeta a un repo de GitHub/GitLab.
2. Render → **New → Blueprint** → elige el repo. Render lee `render.yaml` y crea `starter-api` y `starter-web`.
3. Te pedirá dos variables (`sync: false`), déjalas vacías en el primer deploy o pon lo que esperas:
   - En **starter-api**: `CORS_ORIGIN` = URL del front (`https://starter-web.onrender.com`)
   - En **starter-web**: `VITE_API_URL` = URL de la API (`https://starter-api.onrender.com`)
4. Tras definirlas, redeploy del front (las variables `VITE_*` se incrustan al compilar) y de la API.

## Limitaciones del plan free
- La API **se duerme tras 15 min** sin tráfico; la primera petición tarda ~30-60 s.
- Sin disco persistente: lo que guardes en memoria/archivos se pierde. Usa una base de datos.
- Postgres free de Render **caduca a los 30 días**; para algo duradero mira Neon o Supabase (free).
- Verifica límites actuales en la documentación de Render, pueden cambiar.

## Ruta para ir complicándolo
1. **Base de datos**: sustituye el array de `routes/items.js` por Postgres (`pg` o Prisma/Drizzle). Pon `DATABASE_URL` en `render.yaml`.
2. **Capas**: separa `routes → controllers → services → repositories`.
3. **Validación**: `zod` en las entradas de la API.
4. **Auth**: registro/login con JWT o cookies de sesión; middleware `requireAuth`.
5. **Router en el front**: `react-router`, páginas, estado global/`@tanstack/react-query`.
6. **Tests**: `vitest` + `supertest` (la API ya exporta `createApp()` para esto).
7. **TypeScript** en ambos lados.
8. **CI**: GitHub Actions con lint + tests antes del deploy (Render puede desplegar solo si pasan los checks).
9. **Observabilidad**: logs estructurados (`pino`), `/health` ya listo para el healthcheck.
10. **Monorepo con workspaces** y un paquete compartido (tipos/esquemas) cuando crezca.
