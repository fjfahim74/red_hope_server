
import mongoose, { Schema } from "mongoose";
import { IItem } from "./item.interface";

const itemSchema = new Schema<IItem>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100,
        },
        description: {
            type: String,
            trim: true,
            maxlength: 500,
        },
    },
    {
        timestamps: true,
    }
);

export const Item = mongoose.model<IItem>("Item", itemSchema);
