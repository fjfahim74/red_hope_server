import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate";
import { validateRequest } from "../../middlewares/validateRequest";
import { zodValidator } from "../../middlewares/validateZod";
import { FundingController } from "./funding.controller";
import {
    createCheckoutSchema,
    verifyCheckoutSchema,
} from "./funding.validation";

const router = Router();

router.use(authenticate);

router.get("/", FundingController.getFunds);

router.post(
    "/checkout-session",
    validateRequest({
        body: zodValidator(createCheckoutSchema),
    }),
    FundingController.createCheckoutSession
);

router.post(
    "/checkout-verify",
    validateRequest({
        body: zodValidator(verifyCheckoutSchema),
    }),
    FundingController.verifyCheckoutSession
);

export const FundingRoutes = router;