import { Types } from "mongoose";

export interface IItem {
    _id?: Types.ObjectId;
    name: string;
    description?: string;
    createdAt?: Date;
    updatedAt?: Date;
}