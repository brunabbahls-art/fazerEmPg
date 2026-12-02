import { ObjectId } from "mongodb";
import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
    {
        _Id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },
        nome: {
            type: String,
            required: true,
            trim: true
        },
        descricao: {
            type: String,
            required: true,
            trim: true
        },
        horario: {
            type: String,
            required: true,
            select: false
        },
        local: {
            type: String,
            trim: true,
            unique: true,
            required: true
        },

        preco: {
            type: Number,
            required: true
        },
        cetegoriaId: {
            type: ObjectId,
            required: true
        },
        organizerId: {
            type: ObjectId,
            required: true
        },
        ativo: {
            type: Boolean,
            default: true
        },
        linkIngresso: {
            type: String,
        },
        createdAt: {
            type: Date,
            required: true
        },
        updatedAt: {
            type: Date,
            required:true
        }

    },
    {
        collection: "events",
        timestamps: true,
    }
)

export default mongoose.model("Event", EventSchema)
