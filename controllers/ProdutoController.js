import { Produto } from '../models/Produto.js'

export async function listarProdutos(req, res) {
    try {
        const produtos = await Produto.findAll({
            order: [['createdAt', 'DESC']]
        })
        res.status(200).json(produtos)
    } catch (erro) {
        res.status(500).send('Erro ao listar produtos')
    }
}

export async function cadastrarProduto(req, res) {
    const { nome, codigo, descricao, estoque, estoqueMinimo } = req.body

    if (typeof nome !== 'string' || !nome.trim()) {
        return res.status(400).json({ mensagem: 'Nome é obrigatório' })
    }

    if (typeof codigo !== 'string' || !codigo.trim()) {
        return res.status(400).json({ mensagem: 'Código é obrigatório' })
    }

    if (descricao !== undefined && descricao !== null && typeof descricao !== 'string') {
        return res.status(400).json({ mensagem: 'Descrição deve ser um texto' })
    }

    if (!ehInteiroNaoNegativo(estoque)) {
        return res.status(400).json({ mensagem: 'Estoque deve ser um número inteiro maior ou igual a 0' })
    }

    if (!ehInteiroNaoNegativo(estoqueMinimo)) {
        return res.status(400).json({ mensagem: 'Estoque mínimo deve ser um número inteiro maior ou igual a 0' })
    }

    try {
        const existente = await Produto.findOne({ where: { codigo: codigo.trim() } })

        if (existente) {
            return res.status(409).json({ mensagem: 'Já existe um produto com este código' })
        }

        const produtoCadastrado = await Produto.create({
            nome: nome.trim(),
            codigo: codigo.trim(),
            descricao: descricao ?? null,
            estoque,
            estoqueMinimo
        })

        res.status(201).json(produtoCadastrado)
    } catch (erro) {
        res.status(500).send('Erro ao cadastrar produto')
    }
}

function ehInteiroNaoNegativo(valor) {
    return Number.isInteger(valor) && valor >= 0
}