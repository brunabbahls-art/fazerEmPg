import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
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
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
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
        role: {
            type: String,
            enum: ["user", "organizer", "admin"],
            default: "user"
        },

        ativo: {
            type: Boolean,
            default: true
        }
    },
    {
        collection: "users",
        timestamps: true,
    }
)

export default mongoose.model("User", UserSchema)
