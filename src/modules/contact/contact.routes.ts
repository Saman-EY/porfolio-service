import { Router } from "express";
import { getUser, SendEmail } from "./contact.controller.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { contactValidation } from "./validators.js";
import { rateLimiter } from "../../common/config/rateLimit.config.js";

const ContactRouter = Router();

ContactRouter.post("/", rateLimiter, contactValidation, validate, SendEmail);
ContactRouter.get("/test", rateLimiter, getUser);

export default ContactRouter;
