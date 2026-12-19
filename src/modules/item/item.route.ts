
import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { zodValidator } from "../../middlewares/validateZod";
import { ItemController } from "./item.controller";
import {
    createItemSchema,
    itemIdParamSchema,
    updateItemSchema,
} from "./item.validation";

const router = Router();

router.post(
    "/",
    validateRequest({
        body: zodValidator(createItemSchema),
    }),
    ItemController.createItem
);

router.get("/", ItemController.getAllItems);

router.get(
    "/:id",
    validateRequest({
        params: zodValidator(itemIdParamSchema),
    }),
    ItemController.getItemById
);

router.patch(
    "/:id",
    validateRequest({
        params: zodValidator(itemIdParamSchema),
        body: zodValidator(updateItemSchema),
    }),
    ItemController.updateItem
);

router.delete(
    "/:id",
    validateRequest({
        params: zodValidator(itemIdParamSchema),
    }),
    ItemController.deleteItem
);

export const ItemRoutes = router;
