import Categorie from "../models/Categorie.js"
import categoriesService from "../services/categoriesService.js"

const createCategorie = async (req, res, next) => {
    try {
        const categorie = await categoriesService.createCategorie(req.body)

        res.status(201).json({
            message: "Categoria(a) criado(a) com sucesso",
            data: categorie,
        })
    } catch (error) {
        next(error)
    }
}


export default {
    createCategorie,
}