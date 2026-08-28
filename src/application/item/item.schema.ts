import { z } from "zod";

export const itemSchema = z.object({
	name: z.string().trim().min(1, "El nombre es obligatorio").max(120, "El nombre es demasiado largo"),
	description: z.string().trim().max(500, "La descripción es demasiado larga").optional().or(z.literal("")),
	price: z.coerce
		.number({ invalid_type_error: "El precio debe ser un número" })
		.positive("El precio debe ser mayor a 0"),
	stock: z.coerce
		.number({ invalid_type_error: "El stock debe ser un número" })
		.int("El stock debe ser un número entero")
		.nonnegative("El stock no puede ser negativo"),
});

export type ItemInput = z.infer<typeof itemSchema>;

export function formatZodErrors(error: z.ZodError): string[] {
	return error.issues.map(issue => issue.message);
}
