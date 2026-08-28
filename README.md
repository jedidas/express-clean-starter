# Express + TypeScript + Prisma — Clean Architecture CRUD Starter

Proyecto base con Express, TypeScript, Prisma (sin motor Rust, vía driver adapter),
EJS, Zod, Helmet, ESLint, Sass, Prettier (con `@ianvs/prettier-plugin-sort-imports`)
y browser-sync. Incluye un CRUD de ejemplo (`Item`) organizado en capas
(`domain` / `application` / `infrastructure` / `presentation` / `shared`) con
mensajes de estado success / error / warning vía `connect-flash`.

## Stack

- **Express + TypeScript** — `tsconfig.json` con alias (`@application/*`, `@controllers/*`,
  `@domain/*`, `@generated/*`, `@infrastructure/*`, `@middlewares/*`, `@presentation/*`, `@shared/*`)
- **Prisma 6** — generador `prisma-client` con `engineType = "client"` (sin binario Rust),
  usando `@prisma/adapter-pg` como driver adapter (PostgreSQL) y `prisma.config.ts` para
  la configuración (ya no en `package.json`)
- **EJS** — vistas server-side con partials reutilizables
- **Zod** — validación de variables de entorno y de los formularios del CRUD
- **Helmet** — cabeceras de seguridad HTTP
- **express-session + connect-flash** — mensajes de éxito, error y advertencia
- **method-override** — soporte de `PUT`/`DELETE` desde formularios HTML
- **Sass** — estilos modulares
- **ESLint + Prettier** — lint y formateo, con imports ordenados automáticamente
  por alias mediante `@ianvs/prettier-plugin-sort-imports`
- **browser-sync** — recarga automática del navegador en desarrollo

## Primeros pasos

```bash
pnpm install
cp .env.example .env
# define un SESSION_SECRET propio y ajusta DATABASE_URL si tu conexión a
# PostgreSQL es distinta (usuario, puerto, base de datos)
# asegúrate de que el servicio de PostgreSQL esté corriendo

pnpm prisma:generate    # genera src/generated/prisma
pnpm prisma:migrate     # aplica el esquema contra la base de datos

pnpm dev
```

`pnpm dev` levanta en paralelo:

- el servidor Express con recarga en caliente (`tsx watch`) en `http://localhost:3000`
- la compilación de Sass en modo watch
- browser-sync como proxy en `http://localhost:3001`, con recarga automática al
  cambiar CSS o vistas EJS

## Scripts disponibles

| Script                   | Descripción                                                |
| ------------------------ | ---------------------------------------------------------- |
| `pnpm dev`               | Entorno de desarrollo completo (server + sass + sync)      |
| `pnpm build`             | Compila Sass, copia vistas/cliente generado y transpila TS |
| `pnpm start`             | Ejecuta el build de producción (`dist/src/server.js`)      |
| `pnpm lint` / `lint:fix` | Ejecuta ESLint                                             |
| `pnpm format`            | Formatea el proyecto con Prettier (y ordena imports)       |
| `pnpm prisma:generate`   | Genera el cliente de Prisma en `src/generated/prisma`      |
| `pnpm prisma:migrate`    | Crea/aplica migraciones en desarrollo                      |
| `pnpm prisma:studio`     | Abre Prisma Studio                                         |

## Estructura (arquitectura por capas)

```
src/
  server.ts                          # punto de entrada
  domain/
    item/
      item.entity.ts                  # entidad de dominio
      item.repository.ts               # puerto (interfaz) del repositorio
  application/
    item/
      item.schema.ts                    # validación Zod del formulario
      list-items.use-case.ts
      get-item.use-case.ts
      create-item.use-case.ts
      update-item.use-case.ts
      delete-item.use-case.ts
  infrastructure/
    config/env.ts                        # validación de variables de entorno
    database/prisma-client.ts             # PrismaClient + adapter-pg (PostgreSQL)
    repositories/prisma-item.repository.ts # implementación del puerto con Prisma
  presentation/
    http/
      app.ts                              # configuración de Express
      controllers/item.controller.ts
      middlewares/                          # 404 y manejo de errores
      routes/
      views/                                 # partials, items, errors
      public/scss/                            # estilos fuente
  shared/
    container.ts                            # composición manual de dependencias
    types/                                    # declaraciones (Express + connect-flash)
  generated/prisma/                           # cliente Prisma generado (no versionado)
prisma/
  schema.prisma
prisma.config.ts                              # configuración de Prisma (reemplaza a package.json)
```

## Añadir un nuevo CRUD

1. Agrega el modelo en `prisma/schema.prisma` y corre `pnpm prisma:migrate`.
2. Crea la entidad y el puerto del repositorio en `src/domain/<recurso>/`.
3. Crea el esquema Zod y los casos de uso en `src/application/<recurso>/`.
4. Implementa el repositorio con Prisma en `src/infrastructure/repositories/`.
5. Registra las nuevas dependencias en `src/shared/container.ts`.
6. Crea el controlador en `src/presentation/http/controllers/` (usa
   `req.flash('success' | 'error' | 'warning', mensaje)` para los mensajes de estado)
   y las rutas en `src/presentation/http/routes/`.
7. Crea las vistas en `src/presentation/http/views/` reutilizando los partials
   existentes (`head`, `nav`, `alerts`, `footer`).

## Notas

- Los mensajes flash (`success`, `error`, `warning`) están disponibles en todas las
  vistas mediante `res.locals` y se renderizan con el partial `views/partials/alerts.ejs`.
- El middleware de errores muestra el mensaje detallado solo en `NODE_ENV=development`.
- `src/generated/prisma` se genera con `pnpm prisma:generate` y no debe versionarse
  (ya está en `.gitignore`); `pnpm build` lo copia a `dist/` automáticamente si existe.
- El orden de imports se aplica automáticamente al correr `pnpm format`, agrupando
  módulos nativos, dependencias externas, alias del proyecto (en el orden de
  `tsconfig.json`) y finalmente imports relativos.
