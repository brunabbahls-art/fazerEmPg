import User from "../models/User.js"
import Organizer from "../models/Organizer.js";
import bcrypt from "bcryptjs";


const createOrganizer = async (data) => {
    const { email, nomeOrganizacao, descricao } = data

    if (!email || !nomeOrganizacao || !descricao) {
        const error = new Error("Todos são obrigatórios")
        error.statuscode = 400
        throw error
    }

    const user = await User.findOne({ email })

    if (!user) {
        const error = new Error("Usuario nao encontrado")
        error.statusCode = 400
        throw error
    }

    console.log(user._id)

    const organizerExists = await Organizer.findOne({userId: user._id})

    if (organizerExists) {
        const error = new Error("O nome já foi utilizado")
        error.statusCode = 400
        throw error
    }

    const userUpdate = await User.findByIdAndUpdate(user._id, { role: "organizer" })

    const organizer = await Organizer.create({
        userId: user._id,
        nomeOrganizacao,
        descricao,
        ativo: true
    })

    return Organizer.findById(organizer._id)
        .populate("userId", " email nomeOrganizacao role")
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


const updateOrganizerUser = async (data) => {
    const { email } = data

    if (!email) {
        const error = new Error("O email é obrigatório")
        error.statusCode = 400
        throw error
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() })

    if (!user) {
        const error = new Error("Usuario nao encontrado")
        error.statusCode = 404
        throw error
    }

    const organizer = await Organizer.findOne({ userId: user._id })

    if (!organizer) {
        const error = new Error("Organizador não encontrado")
        error.statusCode = 404
        throw error
    }

    await User.findByIdAndUpdate(
        user._id,
        { role: "user" },
        { new: true, runValidators: true }
    )

    await Organizer.findByIdAndDelete(organizer._id)

    return {
        _id: organizer._id,
        userId: user._id,
        email: user.email,
        role: "user"
    }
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
    updateOrganizerUser,
    deleteOrganizer
}