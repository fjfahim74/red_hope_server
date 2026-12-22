
import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { ItemService } from "./item.service";
import {
    CreateItemInput,
    ItemIdParam,
    UpdateItemInput,
} from "./item.validation";

const createItem = catchAsync(async (req: Request, res: Response) => {
    const payload = res.locals.validated?.body as CreateItemInput;
    const result = await ItemService.createItem(payload);

    sendResponse(res, {
        statusCode: 201,
        message: "Item created successfully",
        data: result,
    });
});

const getAllItems = catchAsync(async (_req: Request, res: Response) => {
    const result = await ItemService.getAllItems();

    sendResponse(res, {
        statusCode: 200,
        message: "Items retrieved successfully",
        data: result,
    });
});

const getItemById = catchAsync(async (req: Request, res: Response) => {
    const { id } = res.locals.validated?.params as ItemIdParam;
    const result = await ItemService.getItemById(id);

    sendResponse(res, {
        statusCode: 200,
        message: "Item retrieved successfully",
        data: result,
    });
});

const updateItem = catchAsync(async (req: Request, res: Response) => {
    const { id } = res.locals.validated?.params as ItemIdParam;
    const payload = res.locals.validated?.body as UpdateItemInput;

    const result = await ItemService.updateItem(id, payload);

    sendResponse(res, {
        statusCode: 200,
        message: "Item updated successfully",
        data: result,
    });
});

const deleteItem = catchAsync(async (req: Request, res: Response) => {
    const { id } = res.locals.validated?.params as ItemIdParam;
    const result = await ItemService.deleteItem(id);

    sendResponse(res, {
        statusCode: 200,
        message: "Item deleted successfully",
        data: result,
    });
});

export const ItemController = {
    createItem,
    getAllItems,
    getItemById,
    updateItem,
    deleteItem,
};
