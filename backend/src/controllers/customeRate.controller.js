import customRateService from "../services/customRate.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getCustomRates = asyncHandler(async (req, res) => {
  const rates = customRateService.getAll();

  return res
    .status(200)
    .json(new ApiResponse(200, rates, "Custom rates fetched"));
});

export const updateCustomRate = asyncHandler(async (req, res) => {
  customRateService.update(req.params.id, req.body.last_rate);

  return res
    .status(200)
    .json(new ApiResponse(200, null, "Custom rate updated"));
});
