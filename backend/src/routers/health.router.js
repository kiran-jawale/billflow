import { Router } from "express";
import { APP_NAME, API_VERSION, BILLER_NAME } from "../constants/config.js";

const router = Router();

const formatUptime = (seconds) => {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  return `${days}d ${hours}h ${minutes}m ${secs}s`;
};
const healthController = (req, res) => {
  const uptime = process.uptime();

  return res.status(200).json({
    success: true,
    message: "Server healthy",
    data: {
      appName: APP_NAME,
      apiVersion: API_VERSION,
      billerName: BILLER_NAME,
      environment: process.env.NODE_ENV,
      nodeVersion: process.version,
      uptimeSeconds: Math.floor(uptime),
      uptimeHuman: formatUptime(uptime),
      timestamp: new Date().toISOString(),
    },
  });
};
router.get("/", healthController);
router.get("/mw", healthController);

export default router;
