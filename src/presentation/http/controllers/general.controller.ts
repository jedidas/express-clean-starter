import type { Request, Response } from "express";

export const GeneralController = {
	homePage(_: Request, res: Response) {
		res.render("pages/home", {
			title: "Home Page",
		});
	},
};
