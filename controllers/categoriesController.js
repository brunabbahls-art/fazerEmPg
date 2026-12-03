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


const getAllCategorires = async (req, res, next) => {
    try {
        const categorie = await categoriesService.getAllCategorires()

        res.status(200).json({
            message: "Categorias mostradas com sucesso",
            data: categorie,
        })
    } catch (error) {
        next(error)
    }
}


const searchCategorieNames = async (req, res, next) => {
    try {
        const categorie = await categoriesService.searchCategorieNames(req.params.name)

        res.status(200).json({
            message: "Categoria encontrada com sucesso",
            data: categorie
        })
    } catch (error) {
        next(error)
    }
}



const updateCategorie = async (req, res, next) => {
    try {
        const categorie = await categoriesService.updateCategorie(req.params.id,
            req.body)

        res.status(200).json({
            message: "Categoria mostrada com sucesso",
            data: categorie,
        })
    } catch (error) {
        next(error)
    }
}

const deleteCategorie = async (req, res, next) => {
    try {
        const categorie = await categoriesService.deleteCategorie(req.params.id)

        res.status(200).json({
            message: "Categoria deletada com sucesso",
            data: categorie
        })
    } catch (error) {
        next(error)
    }
}

export default {
    createCategorie,
    getAllCategorires,
    searchCategorieNames,
    updateCategorie,
    deleteCategorie,
}