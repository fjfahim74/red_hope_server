import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate";
import { authorizeRoles } from "../../middlewares/authorizeRoles";
import { AdminController } from "./admin.controller";

const router = Router();

router.use(authenticate, authorizeRoles("admin"));

router.get("/overview", AdminController.getOverview);
router.get("/users", AdminController.getAllUsers);
router.patch("/users/:id", AdminController.updateUser);

export const AdminRoutes = router;