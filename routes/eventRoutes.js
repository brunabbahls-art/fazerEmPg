import express from "express"
import authMiddleware from "../middlewares/authMiddleware.js"
import adminMiddleware from "../middlewares/adminMiddleware.js"
import eventsController from "../controllers/eventsController.js"
import organizerMiddleware from "../middlewares/organizerMiddleware.js"

const router = express.Router()

router.post(
    "/",
    authMiddleware, organizerMiddleware, eventsController.createEvent
)


router.get(
    "/",
    authMiddleware, eventsController.getAllEvents
)

router.get(
    "/:nome",
    authMiddleware, eventsController.searchEventsByName
)


router.put(
    "/:id",
    authMiddleware, adminMiddleware, organizerMiddleware, eventsController.updateEvent
)

router.delete(
    "/:id",
    authMiddleware, adminMiddleware, organizerMiddleware, eventsController.deleteEvent
)


export default router;