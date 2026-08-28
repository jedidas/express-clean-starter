import { Router } from "express";

import { GeneralController } from "@controllers/general.controller";

const router = Router();

router.get("/", GeneralController.homePage);

export default router;
