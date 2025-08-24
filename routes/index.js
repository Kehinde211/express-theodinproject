const { Router } = require("express")
const indexRouter = Router()

const messages = [
    {
        text: "Hi there!",
        user: "Amando",
        added: new Date(),
    },
    {
        text: "Hellow World!",
        user: "Charles",
        added: new Date(),
    }
]

indexRouter.post("/", (req, res) => {
    const { messageContent } = req.params
    res.send(messageContent)
})

module.exports = indexRouter;