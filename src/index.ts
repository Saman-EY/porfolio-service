import express from "express";
import type { Application } from "express";
import { allExceptionHandler } from "./common/exceptions/all-exception.handler.js";
import { notFoundHandler } from "./common/exceptions/not-found.handler.js";
import MainRouter from "./AllRoutes.js";
import "dotenv/config";
import { corsConfig } from "./common/config/cors.config.js";
import helmet from "helmet";
const app: Application = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("trust proxy", 1); // trust first proxy (Render/Cloudflare)
app.use(corsConfig);

app.use(MainRouter);

notFoundHandler(app);
allExceptionHandler(app);

app.listen(4000, () => {
  console.log("Server is running on port");
});
