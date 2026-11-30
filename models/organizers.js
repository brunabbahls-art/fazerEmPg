import mongoose from "mongoose";

const OrganizerSchema = new mongoose.Schema(
    {
        _Id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },
        nomeOrganizacao: {
            type: String,
            required: true,
            trim: true
        },
        descricao: {
            type: String,
            required: true,
            trim: true
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        telefone: {
            type: String,
            trim: true,
            unique: true
        },
        ativo: {
            type: Boolean,
            default: true
        }
    },
    {
        collection: "organizer",
        timestamps: true,
    }
)

export default mongoose.model("Organizer", OrganizerSchema)
