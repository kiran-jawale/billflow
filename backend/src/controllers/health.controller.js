import { BILLER_NAME } from "../constants/config.js";

export const getHealth = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Server healthy",
    data: {
      billerName: BILLER_NAME,
    },
  });
};
