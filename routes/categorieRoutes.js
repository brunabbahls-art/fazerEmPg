import express from "express"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"
import categoriesController from "../controllers/categoriesController.js"
import organizerMiddleware from "../middlewares/organizerMiddleware.js"
import roleMiddleware from "../middlewares/roleMiddleware.js"

const router = express.Router()

router.post(
    "/",
    authMiddleware, adminMiddleware, categoriesController.createCategorie
)

router.get(
    "/",
    authMiddleware, categoriesController.getAllCategorires
)

router.get(
    "/:nome",
    authMiddleware, categoriesController.searchCategorieNames
)

router.put(
    "/:id",
    authMiddleware, roleMiddleware, categoriesController.updateCategorie
)


router.delete(
    "/:id",
    authMiddleware, adminMiddleware, categoriesController.deleteCategorie
)


export default router 