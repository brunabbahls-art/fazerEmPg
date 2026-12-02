import User from "../models/User.js"
import Organizer from "../models/Organizer.js";
import bcrypt from "bcryptjs";


const createOrganizer = async (data) => {
    const { userId, nomeOrganizacao, descricao } = data

    if (!nomeOrganizacao || !descricao) {
        const error = new Error("O nome e o email são obrigatórios")
        error.statuscode = 400
        throw error
    }

    const organizerExists = await Organizer.findOne({ userId })

    if (organizerExists) {
        const error = new Error("O id já foi utilizado")
        error.statusCode = 400
        throw error
    }

    const user = await User.findByIdAndUpdate(userId, { role: "organizer" })

    const organizer = await Organizer.create({
        userId: userId,
        nomeOrganizacao,
        descricao,
        ativo: true
    })

    return Organizer.findById(organizer._id)
        .populate("userId", " nome nomeOrganizacao telefone role")
}



const getAllOrganizers = async () => {
    return Organizer.find()
}



const getOrganizerById = async (id) => {
    const organizer = await Organizer.findById(id)

    if (!organizer) {
        const error = new Error("Organizador(a) não encontrado")
        error.statusCode = 404
        throw error
    }

    return organizer
}

const updateOrganizer = async (id, data) => {
    const organizer = await Organizer.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!organizer) {
        const error = new Error("Organizador(a) não encontrado")
        error.statusCode = 404
        throw error
    }

    return organizer
}

const deleteOrganizer = async (id) => {
    const organizer = await Organizer.findByIdAndDelete(id)

    if (!organizer) {
        const error = new Error("Organizador(a) não encontrado")
        error.statusCode = 404
        throw error
    }

    return organizer
}

export default {
    createOrganizer,
    getAllOrganizers,
    updateOrganizer,
    deleteOrganizer
}