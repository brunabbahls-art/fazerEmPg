import User from "../models/User.js"
import Categorie from "../models/Categorie.js";
import bcrypt from "bcryptjs";
import categoriesController from "../controllers/categoriesController.js";

const createCategorie = async (data) => {
    const { nomeCategoria, descricao} = data

    if (!nomeCategoria || !descricao ) {
        const error = new Error("Todos os campos são obrigatório ")
        error.statuscode = 400
        throw error
    }

    const categorieExists = await Categorie.findOne({ nomeCategoria })

    if (categorieExists) {
        const error = new Error("O nome já foi utilizado")
        error.statusCode = 400
        throw error
    }

    const categorie = await Categorie.create({
        nomeCategoria,
        descricao
    })

    return {
        _id: categorie._id,
        nomeCategoria: categorie.nomeCategoria,
        descricao: categorie.descricao
    }

    return categorie;
}


const getAllCategorires = async () => {
    return Categorie.find()
}

const searchCategorieNames = async (nome) => {
    const categorie = await Categorie.find({
        nome
    })
    if (!categorie) {
        const error = new Error("Categoria não encontrada")
        error.statusCode = 404
        throw error
    }

    return categorie
}



const updateCategorie = async (id, data) => {
    const categorie = await Categorie.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!categorie) {
        const error = new Error("Categoria não encontrada")
        error.statusCode = 404
        throw error
    }

    return categorie
}

const deleteCategorie = async (id) => {
    const categorie = await Categorie.findByIdAndDelete(id)

    if (!categorie) {
        const error = new Error("Categoria não encontrada")
        error.statusCode = 404
        throw error
    }

    return categorie
}

export default {
    createCategorie,
    getAllCategorires,
    searchCategorieNames,
    updateCategorie,
    deleteCategorie
}
