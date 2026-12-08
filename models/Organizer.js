import mongoose from "mongoose";

const OrganizerSchema = new mongoose.Schema(
    {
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
