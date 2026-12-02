import { Router } from 'express'
import {
    listarProdutos,
    cadastrarProduto,
    buscarProduto,
    atualizarProduto,
    excluirProduto
} from '../controllers/ProdutoController.js'

const router = Router()

router.get('/', listarProdutos)
router.post('/', cadastrarProduto)
router.get('/:id', buscarProduto)
router.put('/:id', atualizarProduto)
router.delete('/:id', excluirProduto)

export default router