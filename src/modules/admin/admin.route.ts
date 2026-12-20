
import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate";
import { authorizeRoles } from "../../middlewares/authorizeRoles";
import { AdminController } from "./admin.controller";

const router = Router();

router.use(authenticate);

// Admin and Volunteer can view dashboard statistics
router.get(
    "/overview",
    authorizeRoles("admin", "volunteer"),
    AdminController.getOverview
);

// Only Admin can manage users
router.get(
    "/users",
    authorizeRoles("admin"),
    AdminController.getAllUsers
);

router.patch(
    "/users/:id",
    authorizeRoles("admin"),
    AdminController.updateUser
);

export const AdminRoutes = router;
