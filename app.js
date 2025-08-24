const express = require("express")
const messageRouter = require("./routes/message")
const indexRouter  = require("./routes/index")
const app = express()
const path = require("node:path")

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("index", { title: "Mini Messageboard", messages: messages  })
})

app.use(express.urlencoded({ extended: true }))
const PORT = process.env.PORT || 3000

app.use("/", indexRouter)
app.use("/new", messageRouter)
app.use((err, req, res, next) => {
    console.log(err);
    res.status(500).send(err);
})


app.listen(PORT, (error) => {
    if(error) {
        return "An error has just been occurred"
    }
    console.log(`Listening on port ${PORT}`)
})

module.exports = app;