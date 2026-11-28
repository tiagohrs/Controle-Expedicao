import { Produto } from '../models/Produto.js'

export async function listarProdutos(req, res) {
    try {
        const produtos = await Produto.findAll()
        res.status(200).json(produtos)
    } catch (erro) {
        res.status(500).send("Erro ao listar produtos")
    }
}

export async function cadastrarProduto(req, res) {
    const produto = {
        nome: req.body.nome, 
        codigo: req.body.nome,
        descricao: req.body.nome,
        estoque: req.body.nome,
        estoqueMinimo: req.body.nome
    }

    if (!produto.nome.trim()) {
        return res.status(400).json({ "mensagem": "Nome é obrigatório" })
    }

    try {
        const produtoCadastrado = await Produto.create(produto)
        res.status(201).json(produtoCadastrado)
    } catch (erro) {
        res.status(500).send("Erro ao cadastro produto")
    }

    if (!produto.codigo.trim()) {
        return res.status(400).json({ "mensagem": "Código é obrigatório" })
    }

    try {
        const produtoCadastrado = await Produto.create(produto)
        res.status(201).json(produtoCadastrado)
    } catch (erro) {
        res.status(500).send("Erro ao cadastro produto")
    }

    if (!produto.descricao.trim()) {
        return res.status(400).json({ "mensagem": "Descrição é obrigatório" })
    }

    try {
        const produtoCadastrado = await Produto.create(produto)
        res.status(201).json(produtoCadastrado)
    } catch (erro) {
        res.status(500).send("Erro ao cadastro produto")
    }

    if (produto.estoque > 0) {
        return res.status(400).json({ "mensagem": "Estoque do produto não pode ser negativo" })
    }

    try {
        const produtoCadastrado = await Produto.create(produto)
        res.status(201).json(produtoCadastrado)
    } catch (erro) {
        res.status(500).send("Erro ao cadastro produto")
    }
    
    if (produto.estoqueMinimo > 0) {
        return res.status(400).json({ "mensagem": "Estoque mínimo do produto não pode ser negativo" })
    }

    try {
        const produtoCadastrado = await Produto.create(produto)
        res.status(201).json(produtoCadastrado)
    } catch (erro) {
        res.status(500).send("Erro ao cadastro produto")
    }

}

