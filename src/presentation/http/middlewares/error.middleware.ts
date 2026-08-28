import type { NextFunction, Request, Response } from "express";

import { env } from "@infrastructure/config/env";

export function errorMiddleware(err: Error, req: Request, res: Response, next: NextFunction) {
	void next;
	console.error(err);
	res.status(500).render("errors/500", {
		title: "Error del servidor",
		message: env.NODE_ENV === "development" ? err.message : "Ha ocurrido un error inesperado",
	});
}
