import mongoose from "mongoose";

const OrganizerSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },
        nomeOrganizacao: {
            type: String,
            required: true,
        },
        descricao: {
            type: String,
            required: true,
        },
        ativo: {
            type: Boolean,
            default: true
        }
    },
    {
        collection: "organizers",
        timestamps: true,
    }
)

export default mongoose.model("Organizer", OrganizerSchema)
