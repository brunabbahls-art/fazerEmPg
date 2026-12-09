import User from "../models/User.js"
import Event from "../models/Event.js";
import bcrypt from "bcryptjs";

const createEvent = async (data) => {
    const { nomeEvento, descricao, horario, local, preco, nomeCategoria, linkIngresso} = data
    

    if (!nomeEvento || !descricao || !horario || !local || preco === undefined || !nomeCategoria ) {
        const error = new Error("Todos os campos são obrigatório ")
        error.statuscode = 400
        throw error
    }

    const eventExists = await Event.findOne({ nomeEvento })

    if (eventExists) {
        const error = new Error("O nome desse evento já foi utilizado")
        error.statusCode = 400
        throw error
    }

    const event = await Event.create({
        nomeEvento,
        descricao,
        horario,
        local, 
        preco,
        nomeCategoria,
        linkIngresso
    })

    return {
        _id: event._id,
        nomeEvento: event.nomeEvento,
        descricao: event.descricao,
        horario: event.horario,
        local: event.local,
        preco: event.preco,
        nomeCategoria: event.nomeCategoria,
        linkIngresso: event.linkIngresso
    }

    return event;
}


const getAllEvents = async () => {
    return Event.find()
}


const searchEventsByName = async (nome) => {
    const event = await Event.find({
        nome
    })
    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    return event
}

const updateEvent = async (id, data) => {
    const event = await Event.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    return event
}

const deleteEvent = async (id, user) => {
    const event = await Event.findById(id)

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    const isAdmin = user.role === "admin"
    const isOrganizer = String(event.organizer) === String(user.id)

    if (!isAdmin && !isOrganizer) {
        const error = new Error(
            user.role === "organizer"
                ? "Você só pode excluir eventos criados por você"
                : "Apenas administradores ou o organizador do evento podem excluí-lo"
        )
        error.statusCode = 403
        throw error
    }

    await event.deleteOne()
    return event
}


export default {
    createEvent,
    getAllEvents,
    searchEventsByName,
    updateEvent,
    deleteEvent
}