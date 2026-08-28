import type { NextFunction, Request, Response } from "express";

import { formatZodErrors, itemSchema } from "@application/item/item.schema";
import { container } from "@shared/container";

export const itemController = {
	async list(_: Request, res: Response, next: NextFunction) {
		try {
			const items = await container.listItems.execute();
			res.render("items/index", { title: "Artículos", items });
		} catch (error) {
			next(error);
		}
	},

	newForm(_: Request, res: Response) {
		res.render("items/form", {
			title: "Nuevo artículo",
			item: null,
			formAction: "/items",
			formMethod: "POST",
		});
	},

	async create(req: Request, res: Response, next: NextFunction) {
		const parsed = itemSchema.safeParse(req.body);

		if (!parsed.success) {
			formatZodErrors(parsed.error).forEach(message => req.flash("warning", message));
			return res.redirect("/items/new");
		}

		try {
			await container.createItem.execute(parsed.data);
			req.flash("success", "Artículo creado correctamente");
			res.redirect("/items");
		} catch (error) {
			next(error);
		}
	},

	async editForm(req: Request, res: Response, next: NextFunction) {
		try {
			const item = await container.getItem.execute(Number(req.params.id));

			if (!item) {
				req.flash("error", "Artículo no encontrado");
				return res.redirect("/items");
			}

			res.render("items/form", {
				title: "Editar artículo",
				item,
				formAction: `/items/${item.id}?_method=PUT`,
				formMethod: "POST",
			});
		} catch (error) {
			next(error);
		}
	},

	async update(req: Request, res: Response, next: NextFunction) {
		const id = Number(req.params.id);
		const parsed = itemSchema.safeParse(req.body);

		if (!parsed.success) {
			formatZodErrors(parsed.error).forEach(message => req.flash("warning", message));
			return res.redirect(`/items/${id}/edit`);
		}

		try {
			await container.updateItem.execute(id, parsed.data);
			req.flash("success", "Artículo actualizado correctamente");
			res.redirect("/items");
		} catch (error) {
			next(error);
		}
	},

	async remove(req: Request, res: Response, next: NextFunction) {
		try {
			await container.deleteItem.execute(Number(req.params.id));
			req.flash("success", "Artículo eliminado correctamente");
			res.redirect("/items");
		} catch (error) {
			next(error);
		}
	},
};
