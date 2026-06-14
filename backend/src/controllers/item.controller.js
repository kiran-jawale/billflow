import itemService from "../services/item.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createItem = asyncHandler(async (req, res) => {
  const item = itemService.create(req.body);

  return res.status(201).json(new ApiResponse(201, item, "Item created"));
});

export const getItems = asyncHandler(async (req, res) => {
  const items = itemService.getAll(req.query.search);

  return res.status(200).json(new ApiResponse(200, items, "Items fetched"));
});

export const getItem = asyncHandler(async (req, res) => {
  const item = itemService.getById(req.params.id);

  return res.status(200).json(new ApiResponse(200, item, "Item fetched"));
});

export const getItemWithRate = asyncHandler(async (req, res) => {
  const item = itemService.getItemWithRate(
    req.params.itemId,
    req.params.customerId
  );

  return res.status(200).json(new ApiResponse(200, item, "Item fetched"));
});

export const updateItem = asyncHandler(async (req, res) => {
  const item = itemService.update(req.params.id, req.body);

  return res.status(200).json(new ApiResponse(200, item, "Item updated"));
});

export const deleteItem = asyncHandler(async (req, res) => {
  itemService.delete(req.params.id);

  return res.status(200).json(new ApiResponse(200, null, "Item deleted"));
});
