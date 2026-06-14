import { Router } from "express";

import {
  createInvoice,
  getInvoices,
  getInvoice,
  updateInvoice,
  deleteInvoice,
  downloadInvoicePdf,
} from "../controllers/invoice.controller.js";

const router = Router();

router.route("/").get(getInvoices).post(createInvoice);

router.route("/:id").get(getInvoice).put(updateInvoice).delete(deleteInvoice);

router.get("/:id/pdf", downloadInvoicePdf);

export default router;
