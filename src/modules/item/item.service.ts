
import { ERROR_CODES } from "../../constants/errorCodes";
import { AppError } from "../../utils/AppError";
import { Item } from "./item.model";
import { CreateItemInput, UpdateItemInput } from "./item.validation";

const createItem = async (payload: CreateItemInput) => {
    const item = await Item.create(payload);

    return item.toObject();
};

const getAllItems = async () => {
    const items = await Item.find().sort({ createdAt: -1 }).lean();

    return items;
};

const getItemById = async (id: string) => {
    const item = await Item.findById(id).lean();

    if (!item) {
        throw new AppError(404, "Item not found", ERROR_CODES.NOT_FOUND);
    }

    return item;
};

const updateItem = async (id: string, payload: UpdateItemInput) => {
    const item = await Item.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    }).lean();

    if (!item) {
        throw new AppError(404, "Item not found", ERROR_CODES.NOT_FOUND);
    }

    return item;
};

const deleteItem = async (id: string) => {
    const item = await Item.findByIdAndDelete(id).lean();

    if (!item) {
        throw new AppError(404, "Item not found", ERROR_CODES.NOT_FOUND);
    }

    return item;
};

export const ItemService = {
    createItem,
    getAllItems,
    getItemById,
    updateItem,
    deleteItem,
};
