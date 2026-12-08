import express from "express"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"
import organizersController from "../controllers/organizersController.js"
import organizerMiddleware from "../middlewares/organizerMiddleware.js"

const router = express.Router()

router.post(
    "/",
    authMiddleware, adminMiddleware, organizersController.createOrganizer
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
    authMiddleware, organizerMiddleware, adminMiddleware, organizersController.updateOrganizer
)

router.patch(
    "/:id",
    authMiddleware, adminMiddleware, organizersController.updateOrganizerUser
)

router.delete(
    "/:id",
    authMiddleware, adminMiddleware, organizerMiddleware, organizersController.deleteOrganizer
)

export default router;