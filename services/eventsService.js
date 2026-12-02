// import User from "../models/User.js"
// import Event from "../models/Event.js";
// import bcrypt from "bcryptjs";

// const createEvent = async (data) => {
//     const { Id, nome, descricao, horario } = data

//     if (!nome || !codigo || !cargaHoraria || !teacherId) {
//         const error = new Error("Todos os campos são obrigatório ")
//         error.statuscode = 400
//         throw error
//     }

//     const teacher = await Teacher.findById(teacherId)

//     if (!teacher) {
//         const error = new Error("O id do professor é obrigatório")
//         error.statuscode = 400
//         throw error
//     }

//     const subjectExists = await Subject.findOne({ teacherId })

//     if (subjectExists) {
//         const error = new Error("O id do professor já foi utilizado")
//         error.statusCode = 400
//         throw error
//     }

//     const subject = await Subject.create({
//         teacherId,
//         nome,
//         codigo,
//         cargaHoraria
//     })

//     return {
//         _id: subject._id,
//         teacherId: subject.teacherId,
//         nome: subject.nome,
//         codigo: subject.codigo,
//         cargaHoraria: subject.cargaHoraria,
//         createdAt: subject.createdAt,
//         updatedAt: subject.updatedAt
//     }

//     return subject;
// }