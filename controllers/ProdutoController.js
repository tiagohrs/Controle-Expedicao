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

    if (nome.trim().length > 255) {
        return res.status(400).json({ mensagem: 'Nome deve ter no máximo 255 caracteres' })
    }

    if (typeof codigo !== 'string' || !codigo.trim()) {
        return res.status(400).json({ mensagem: 'Código é obrigatório' })
    }

    if (codigo.trim().length > 255) {
        return res.status(400).json({ mensagem: 'Código deve ter no máximo 255 caracteres' })
    }

    if (descricao !== undefined && descricao !== null && typeof descricao !== 'string') {
        return res.status(400).json({ mensagem: 'Descrição deve ser um texto' })
    }

    if (typeof descricao === 'string' && descricao.length > 255) {
        return res.status(400).json({ mensagem: 'Descrição deve ter no máximo 255 caracteres' })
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

export async function buscarProduto(req, res) {
    const id = validarId(req.params.id)

    if (id === null) {
        return res.status(400).json({ mensagem: 'ID inválido' })
    }

    try {
        const produto = await Produto.findByPk(id)

        if (!produto) {
            return res.status(404).json({ mensagem: 'Produto não encontrado' })
        }

        res.status(200).json(produto)
    } catch (erro) {
        res.status(500).send('Erro ao buscar produto')
    }
}

export async function atualizarProduto(req, res) {
    const id = validarId(req.params.id)

    if (id === null) {
        return res.status(400).json({ mensagem: 'ID inválido' })
    }

    if ('estoque' in req.body) {
        return res.status(400).json({ mensagem: 'Estoque não pode ser alterado por esta operação' })
    }

    const { nome, codigo, descricao, estoqueMinimo } = req.body

    if (typeof nome !== 'string' || !nome.trim()) {
        return res.status(400).json({ mensagem: 'Nome é obrigatório' })
    }

    if (nome.trim().length > 255) {
        return res.status(400).json({ mensagem: 'Nome deve ter no máximo 255 caracteres' })
    }

    if (typeof codigo !== 'string' || !codigo.trim()) {
        return res.status(400).json({ mensagem: 'Código é obrigatório' })
    }

    if (codigo.trim().length > 255) {
        return res.status(400).json({ mensagem: 'Código deve ter no máximo 255 caracteres' })
    }

    if (descricao !== undefined && descricao !== null && typeof descricao !== 'string') {
        return res.status(400).json({ mensagem: 'Descrição deve ser um texto' })
    }

    if (typeof descricao === 'string' && descricao.length > 255) {
        return res.status(400).json({ mensagem: 'Descrição deve ter no máximo 255 caracteres' })
    }

    if (!ehInteiroNaoNegativo(estoqueMinimo)) {
        return res.status(400).json({ mensagem: 'Estoque mínimo deve ser um número inteiro maior ou igual a 0' })
    }

    try {
        const produto = await Produto.findByPk(id)

        if (!produto) {
            return res.status(404).json({ mensagem: 'Produto não encontrado' })
        }

        const produtoExistente = await Produto.findOne({
            where: { codigo: codigo.trim() }
            
        })

        if (produtoExistente && produtoExistente.id !== id) {
            return res.status(409).json({ mensagem: 'Já existe um produto com este código' })
        }

        await produto.update({
            nome: nome.trim(),
            codigo: codigo.trim(),
            descricao: descricao ?? null,
            estoqueMinimo
        })

        res.status(200).json(produto)
    } catch (erro) {
        res.status(500).send('Erro ao atualizar produto')
    }
}

export async function excluirProduto(req, res) {
    const id = validarId(req.params.id)

    if (id === null) {
        return res.status(400).json({ mensagem: 'ID inválido' })
    }

    try {
        const produto = await Produto.findByPk(id)

        if (!produto) {
            return res.status(404).json({ mensagem: 'Produto não encontrado' })
        }

        await produto.destroy()

        res.status(204).send()
    } catch (erro) {
        res.status(500).send('Erro ao excluir produto')
    }
}

function validarId(valor) {
    const numero = Number(valor)

    if (!Number.isInteger(numero) || numero <= 0) {
        return null
    }

    return numero
}

function ehInteiroNaoNegativo(valor) {
    return Number.isInteger(valor) && valor >= 0
}