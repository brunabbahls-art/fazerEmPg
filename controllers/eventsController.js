import Event from "../models/Event.js"
import eventsService from "../services/eventsService.js"

const createEvent = async (req, res, next) => {
    try {
        const event = await eventsService.createEvent(req.body)

        res.status(201).json({
            message: "Evento(a) criado(a) com sucesso",
            data: event,
        })
    } catch (error) {
        next(error)
    }
}

const getAllEvents = async (req, res, next) => {
    try {
        const event = await eventsService.getAllEvents()

        res.status(200).json({
            message: "Eventos mostrados com sucesso",
            data: event,
        })
    } catch (error) {
        next(error)
    }
}



const searchEventsByName = async (req, res, next) => {
    try {
        const event = await eventsService.searchEventsByName(req.params.name)

        res.status(200).json({
            message: "Evento encontrado com sucesso",
            data: event
        })
    } catch (error) {
        next(error)
    }
}


const updateEvent = async (req, res, next) => {
    try {
        const event = await eventsService.updateEvent(req.params.id,
            req.body)

        res.status(200).json({
            message: "Evento mostrado com sucesso",
            data: event,
        })
    } catch (error) {
        next(error)
    }
}

const deleteEvent = async (req, res, next) => {
    try {
        const event = await eventsService.deleteEvent(req.params.id, req.user)

        res.status(200).json({
            message: "Evento deletado com sucesso",
            data: event
        })
    } catch (error) {
        next(error)
    }
}


export default {
    createEvent,
    getAllEvents,
    searchEventsByName,
    updateEvent,
    deleteEvent
}