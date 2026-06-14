import invoiceService from "../services/invoice.service.js";
import pdfService from "../services/pdf.service.js";

import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createInvoice = asyncHandler(async (req, res) => {
  const invoice = invoiceService.create(req.body);

  return res.status(201).json(new ApiResponse(201, invoice, "Invoice created"));
});

export const getInvoices = asyncHandler(async (req, res) => {
  const invoices = invoiceService.getAll(req.query.search);

  return res
    .status(200)
    .json(new ApiResponse(200, invoices, "Invoices fetched"));
});

export const getInvoice = asyncHandler(async (req, res) => {
  const invoice = invoiceService.getById(req.params.id);

  return res.status(200).json(new ApiResponse(200, invoice, "Invoice fetched"));
});

export const updateInvoice = asyncHandler(async (req, res) => {
  const invoice = invoiceService.update(req.params.id, req.body);

  return res.status(200).json(new ApiResponse(200, invoice, "Invoice updated"));
});

export const deleteInvoice = asyncHandler(async (req, res) => {
  invoiceService.delete(req.params.id);

  return res.status(200).json(new ApiResponse(200, null, "Invoice deleted"));
});

export const downloadInvoicePdf = asyncHandler(async (req, res) => {
  pdfService.generateInvoice(res, req.params.id);
});
