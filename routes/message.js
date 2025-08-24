const { Router } = require("express")
const messageRouter = Router();

messageRouter.get("/new", (req, res) => {
    const { messages } = req.body;
    messages.push({ text: messageText, user: messageUser, added: newDate()})
    res.redirect("/")
})

module.exports = messageRouter;