import { Router } from "express";
import ContactRouter from "./modules/contact/contact.routes.js";

const MainRouter = Router();

MainRouter.use("/contact", ContactRouter);

export default MainRouter;
