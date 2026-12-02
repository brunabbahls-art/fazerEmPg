import User from "../models/User.js"
import Categorie from "../models/Categorie.js";
import bcrypt from "bcryptjs";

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


export default {
    createCategorie
}
