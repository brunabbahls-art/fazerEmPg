const roleMiddleware = (req, res, next) => {
    if (req.user.role === "user") {
        return res.status(403).json({
            error: "Acesso negado"
        })
    }

    next()
}

export default roleMiddleware;