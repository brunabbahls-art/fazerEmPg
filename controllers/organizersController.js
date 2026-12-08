import Organizer from "../models/Organizer.js"
import organizersService from "../services/organizersService.js"

const createOrganizer = async (req, res, next) => {
    try {
        const organizer = await organizersService.createOrganizer(req.body)

        res.status(201).json({
            message: "Organizador(a) criado(a) com sucesso",
            data: organizer,
        })
    } catch (error) {
        next(error)
    }
}


const getAllOrganizers = async (req, res, next) => {
    try {
        const organizer = await organizersService.getAllOrganizers()

        res.status(200).json({
            message: "Organizador(a) mostrado(a) com sucesso",
            data: organizer,
        })
    } catch (error) {
        next(error)
    }
}


const getOrganizerById = async (req, res, next) => {
    try {
        const organizer = await Organizer.findById(req.params.id)

        res.status(200).json({
            message: "Organizador(a) mostrado(a) com sucesso",
            data: organizer
        })
    } catch (error) {
        next(error)
    }
}


const updateOrganizer = async (req, res, next) => {
    try {
        const organizer = await organizersService.updateOrganizer(req.params.id,
            req.body)

        res.status(200).json({
            message: "Organizador(a) mostrado(a) com sucesso",
            data: organizer,
        })
    } catch (error) {
        next(error)
    }
}

const updateOrganizerUser = async (req, res, next) => {
    try {
        const organizer = await organizersService.updateOrganizerUser(req.params.id)

        res.status(200).json({
            message: "Organizador atualizado para usuário com sucesso",
            data: organizer,
        })

    } catch (error) {
        next(error)
    }
}


const deleteOrganizer = async (req, res, next) => {
    try {
        const organizer = await organizersService.deleteOrganizer(req.params.id)

        res.status(200).json({
            message: "Organizador(a) deletado(a) com sucesso",
            data: organizer
        })
    } catch (error) {
        next(error)
    }
}

export default {
    createOrganizer,
    getAllOrganizers,
    getOrganizerById,
    updateOrganizer,
    updateOrganizerUser,
    deleteOrganizer
}