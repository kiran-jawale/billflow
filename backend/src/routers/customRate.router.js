import { Router } from "express";

import {
  getCustomRates,
  updateCustomRate,
} from "../controllers/customeRate.controller.js";

const router = Router();

router.get("/", getCustomRates);

router.put("/:id", updateCustomRate);

export default router;
