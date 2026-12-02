import express from "express"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"
import categoriesController from "../controllers/categoriesController.js"

const router = express.Router()

router.post(
    "/",
    authMiddleware, categoriesController.createCategorie
)

export default router