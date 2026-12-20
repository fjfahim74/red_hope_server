
import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { zodValidator } from "../../middlewares/validateZod";
import { DonorController } from "./donor.controller";
import { searchDonorsSchema } from "./donor.validation";

const router = Router();

router.get(
    "/search",
    validateRequest({
        query: zodValidator(searchDonorsSchema),
    }),
    DonorController.searchDonors
);

export const DonorRoutes = router;
