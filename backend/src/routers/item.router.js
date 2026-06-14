import { Router } from "express";

import {
  createItem,
  getItems,
  getItem,
  getItemWithRate,
  updateItem,
  deleteItem,
} from "../controllers/item.controller.js";

const router = Router();

router.route("/").get(getItems).post(createItem);

router.get("/:itemId/customer/:customerId", getItemWithRate);

router.route("/:id").get(getItem).put(updateItem).delete(deleteItem);

export default router;
