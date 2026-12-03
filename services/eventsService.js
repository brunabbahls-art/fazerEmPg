import User from "../models/User.js"
import Event from "../models/Event.js";
import bcrypt from "bcryptjs";

const createEvent = async (data) => {
    const { nomeEvento, descricao, horario, local, preco, nomeCategoria, organizerId, linkIngresso} = data

    if (!nomeEvento || !descricao || !horario || !local || !preco || !nomeCategoria || !organizerId|| !linkIngresso) {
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
        organizerId,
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
        organizerId: event.organizerId,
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

const deleteEvent = async (id) => {
    const event = await Event.findByIdAndDelete(id)

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    return event
}

export default {
    createEvent,
    getAllEvents,
    searchEventsByName,
    updateEvent,
    deleteEvent
}