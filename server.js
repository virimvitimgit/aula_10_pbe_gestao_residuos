const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

const usuarioRoutes = require("./src/routes/usuario.routes")
app.use("/usuario", usuarioRoutes)

const ocorrenciaRoutes = require("./src/routes/ocorrencia.routes")
app.use("/ocorrencia", ocorrenciaRoutes)

app.listen(3000, () => {
    console.log("Servidor Online")
})