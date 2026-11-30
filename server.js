import express from "express";
import dotenv from "dotenv";
//import cors from "cors";

import connectDB from "./config/db.js";

import userRoutes from './routes/userRoutes.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Ok",
        message: "Servidor rodando"
    });
});

app.use("/users", userRoutes);

app.use((error, req, res, next) => {
    console.error(error.message);

    res.status(error.statusCode || 500).json({
        error: error.message
    });
});

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`O servidor está rodando na porta: ${PORT}`);
        });
    } catch (error) {
        console.error("Erro crítico ao iniciar o servidor:", error);
        process.exit(1);
    }
};

startServer();