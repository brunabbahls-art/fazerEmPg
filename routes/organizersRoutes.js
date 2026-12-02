import express from "express"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"
import organizersController from "../controllers/organizersController.js"

const router = express.Router()

router.post(
    "/",
    authMiddleware, organizersController.createOrganizer
)

router.get(
    "/",
    authMiddleware, organizersController.getAllOrganizers
)

router.get(
    "/:id",
    authMiddleware, organizersController.getOrganizerById
)


router.put(
    "/:id",
    authMiddleware, organizersController.updateOrganizer
)

router.delete(
    "/:id",
    authMiddleware, organizersController.deleteOrganizer
)

export default router;