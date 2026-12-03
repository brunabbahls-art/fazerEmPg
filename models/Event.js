import { ObjectId } from "mongodb";
import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
    {
        nomeEvento: {
            type: String,
            required: true,
            unique: true
        },
        descricao: {
            type: String,
            required: true,
        },
        horario: {
            type: String,
            required: true,
        },
        local: {
            type: String,
            trim: true,
        },

        preco: {
            type: String,
            required: true
        },
        nomeCategoria: {
            type: String,
            required: true
        },
        organizerId: {
            type: ObjectId,
            required: true,
            ref: "Organizer"
        },
        linkIngresso: {
            type: String,
        },
        ativo: {
            type: Boolean,
            default: true
        },

    },
    {
        collection: "events",
        timestamps: true,
    }
)

export default mongoose.model("Event", EventSchema)
