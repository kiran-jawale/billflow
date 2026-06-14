import customerService from "../services/customer.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createCustomer = asyncHandler(async (req, res) => {
  const customer = customerService.create(req.body);

  return res
    .status(201)
    .json(new ApiResponse(201, customer, "Customer created"));
});

export const getCustomers = asyncHandler(async (req, res) => {
  const customers = customerService.getAll(req.query.search);

  return res
    .status(200)
    .json(new ApiResponse(200, customers, "Customers fetched"));
});

export const getCustomer = asyncHandler(async (req, res) => {
  const customer = customerService.getById(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, customer, "Customer fetched"));
});

export const updateCustomer = asyncHandler(async (req, res) => {
  const customer = customerService.update(req.params.id, req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, customer, "Customer updated"));
});

export const deleteCustomer = asyncHandler(async (req, res) => {
  customerService.delete(req.params.id);

  return res.status(200).json(new ApiResponse(200, null, "Customer deleted"));
});
