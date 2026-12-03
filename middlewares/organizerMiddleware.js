const organizerMiddleware = (req, res, next) => {
    if (req.user.role !== "organizer") {
        return res.status(403).json({
            error: "Acesso negado"
        })
    }

    next()
}

export default organizerMiddleware;