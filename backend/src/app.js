import express from "express";
import cors from "cors";
import morgan from "morgan";

import { API_PREFIX, CORS_ORIGIN } from "./constants/config.js";

import { morganStream } from "./utils/metrics.logger.js";

import customerRouter from "./routers/customer.router.js";
import itemRouter from "./routers/item.router.js";
import customRateRouter from "./routers/customRate.router.js";
import invoiceRouter from "./routers/invoice.router.js";
import healthRouter from "./routers/health.router.js";

import errorMiddleware from "./middlewares/errorMiddleware.js";

const app = express();

app.use(
  cors({
    origin: CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb",
  })
);

app.use(
  morgan(":method :url | :status | :response-time ms", { stream: morganStream })
);

app.use(`${API_PREFIX}/me`, healthRouter);
app.use(`${API_PREFIX}/customers`, customerRouter);
app.use(`${API_PREFIX}/items`, itemRouter);
app.use(`${API_PREFIX}/custom-rates`, customRateRouter);
app.use(`${API_PREFIX}/invoices`, invoiceRouter);

app.use(errorMiddleware);

export default app;
