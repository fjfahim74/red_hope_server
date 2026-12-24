import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate";
import { authorizeRoles } from "../../middlewares/authorizeRoles";
import { requireActive } from "../../middlewares/requireActive";
import { validateRequest } from "../../middlewares/validateRequest";
import { zodValidator } from "../../middlewares/validateZod";
import { DonationRequestController } from "./donationRequest.controller";
import {
    createDonationRequestSchema,
    updateDonationRequestSchema,
    donationRequestIdParamSchema,
    updateDonationStatusSchema,
} from "./donationRequest.validation";

const router = Router();

// Public donation requests
router.get("/", DonationRequestController.getPublicDonationRequests);

// All donation requests - Admin and Volunteer
router.get(
    "/admin/all",
    authenticate,
    authorizeRoles("admin", "volunteer"),
    DonationRequestController.getAllDonationRequests
);

// Create request - active donors only
router.post(
    "/",
    authenticate,
    authorizeRoles("donor"),
    requireActive,
    validateRequest({
        body: zodValidator(createDonationRequestSchema),
    }),
    DonationRequestController.createDonationRequest
);

// My donation requests
router.get(
    "/my",
    authenticate,
    DonationRequestController.getMyDonationRequests
);

// Donation request details
router.get(
    "/:id",
    authenticate,
    validateRequest({
        params: zodValidator(donationRequestIdParamSchema),
    }),
    DonationRequestController.getDonationRequestById
);

// Edit request - donor or admin
router.patch(
    "/:id",
    authenticate,
    authorizeRoles("donor", "admin"),
    validateRequest({
        params: zodValidator(donationRequestIdParamSchema),
        body: zodValidator(updateDonationRequestSchema),
    }),
    DonationRequestController.updateDonationRequest
);

// Delete request - donor or admin
router.delete(
    "/:id",
    authenticate,
    authorizeRoles("donor", "admin"),
    validateRequest({
        params: zodValidator(donationRequestIdParamSchema),
    }),
    DonationRequestController.deleteDonationRequest
);

// Donate - active donors only
router.post(
    "/:id/donate",
    authenticate,
    authorizeRoles("donor", "volunteer", "admin"),
    requireActive,
    validateRequest({
        params: zodValidator(donationRequestIdParamSchema),
    }),
    DonationRequestController.donateToRequest
);

// Complete or cancel request
router.patch(
    "/:id/status",
    authenticate,
    authorizeRoles("donor", "volunteer", "admin"),
    validateRequest({
        params: zodValidator(donationRequestIdParamSchema),
        body: zodValidator(updateDonationStatusSchema),
    }),
    DonationRequestController.updateDonationStatus
);

export const DonationRequestRoutes = router;