const express = require("express")
const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send("API Funcionando !")
})

//api
let ferramentas = [
    {id: 1, nome:"Martelo", preco:25, disponivel: true},
    {id: 2, nome:"Chave de Fenda", preco:15, disponivel: true},
    {id: 3, nome:"Alicate", preco:32, disponivel: false},
    {id: 4, nome:"Serrote", preco:54, disponivel: true}
]

//usa o get normal
app.get("/ferramentas", (req, res) => {
    res.json(ferramentas)
})

//usa o get normal e poe o id do lado
app.get("/ferramentas/:id", (req, res) => {
    const id = Number(req.params.id)
    const ferramenta = ferramentas.find(u => u.id === id)
    if(!ferramenta){
        return res.status(404).json({erro: "Ferramenta não encontrada"})
    }
    res.json(ferramenta)
})

//{"nome":"Britadeira", "preco":125, "disponivel": true}
app.post("/ferramentas", (req, res) => {
    const novo = {  
        id: ferramentas.length + 1,
        nome: req.body.nome,
        preco: req.body.preco,
        disponivel: req.body.disponivel
    }
    ferramentas.push(novo)
    res.status(201).json(novo)
})

//{"nome":"Alicate", "preco": 40, "disponivel": false}
app.put("/ferramentas/:id", (req, res) => {
    const id = Number(req.params.id)
    const ferramenta = ferramentas.find(u => u.id === id)
    if(!ferramenta){
        return res.status(404).json({erro: "Ferramenta não encontrada"})
    }
    ferramenta.nome = req.body.nome
    res.json(ferramenta)
})

//é só por a api endereçada que deleta o id
app.delete("/ferramentas/:id", (req, res) => {
    const id = Number(req.params.id)
    ferramentas = ferramentas.filter(u => u.id !== id)
    res.json({mensagem: "Ferramenta removida com sucesso"})
})

//rodar no server
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})