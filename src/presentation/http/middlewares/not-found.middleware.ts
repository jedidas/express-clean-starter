import type { Request, Response } from "express";

export function notFoundMiddleware(req: Request, res: Response) {
	res.status(404).render("errors/404", { title: "Página no encontrada" });
}
