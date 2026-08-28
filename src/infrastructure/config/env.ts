import "dotenv/config";

import { z } from "zod";

const envSchema = z.object({
	NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
	PORT: z.coerce.number().default(3000),
	DATABASE_URL: z.string().min(1, "DATABASE_URL es obligatorio"),
	SESSION_SECRET: z.string().min(10, "SESSION_SECRET debe tener al menos 10 caracteres"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
	console.error("Variables de entorno inválidas:", parsed.error.flatten().fieldErrors);
	process.exit(1);
}

export const env = parsed.data;
