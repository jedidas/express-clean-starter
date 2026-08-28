import { Router } from "express";

import generalRoutes from "./general.routes";
import itemRoutes from "./item.routes";

const router = Router();

// router.get("/", (req, res) => res.redirect("/items"));
router.use("/", generalRoutes);
router.use("/items", itemRoutes);

export default router;
