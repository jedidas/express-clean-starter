import { Router } from "express";

import { itemController } from "@controllers/item.controller";

const router = Router();

router.get("/", itemController.list);
router.get("/new", itemController.newForm);
router.post("/", itemController.create);
router.get("/:id/edit", itemController.editForm);
router.put("/:id", itemController.update);
router.delete("/:id", itemController.remove);

export default router;
