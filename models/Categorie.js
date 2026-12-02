import { ObjectId } from "mongodb";
import mongoose from "mongoose";

const CategorieSchema = new mongoose.Schema(
    {
        nomeCategoria: {
            type: String,
            required: true,
            trim: true
        },
        descricao: {
            type: String,
            required: true,
            trim: true
        },
        ativo: {
            type: Boolean,
            default: true
        },

    },
    {
        collection: "categories",
        timestamps: true,
    }
)

export default mongoose.model("Categorie", CategorieSchema)
  
