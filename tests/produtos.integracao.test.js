import { expect, it, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../app.js';
import { sequelize } from '../database.js';
import { Produto } from '../models/Produto.js';

beforeAll(async () => {
    await sequelize.sync();
})

afterAll(async () => {
    await Produto.destroy({
        where: {}
    });
    await sequelize.close();
})

if (process.env.DB_NAME !== 'controle_expedicao_teste') {
    throw new Error('Use o banco de testes.')
}

//=======================================
// VALIDAÇÕES POST
//=======================================

it('POST /produtos retorna 400 quando o estoque é negativo', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: -1,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque deve ser um número inteiro maior ou igual a 0'
    );
});

it('POST /produtos retorna 201 gravado no banco', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-CAD-001',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(201);

    const salvo = await Produto.findByPk(resposta.body.id);
    expect(salvo).not.toBeNull();
    expect(salvo.codigo).toBe(produto.codigo);
    expect(salvo.estoque).toBe(produto.estoque);
});

it('POST /produtos retorna 400 quando o estoque não é inteiro', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-002',
        estoque: 1.5,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque deve ser um número inteiro maior ou igual a 0'
    );
});

it('POST /produtos retorna 400 quando o estoque é texto', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-003',
        estoque: 'abc',
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque deve ser um número inteiro maior ou igual a 0'
    );
});

it('POST /produtos retorna 400 quando o estoque está ausente', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-006',
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque deve ser um número inteiro maior ou igual a 0'
    );
});

it('POST /produtos retorna 400 quando o estoque mínimo é negativo', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-004',
        estoque: 10,
        estoqueMinimo: -5
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque mínimo deve ser um número inteiro maior ou igual a 0'
    );
});

it('POST /produtos retorna 400 quando o estoque mínimo está ausente', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-007',
        estoque: 10
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque mínimo deve ser um número inteiro maior ou igual a 0'
    );
});

it('POST /produtos retorna 400 quando o estoque mínimo é fracionário', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-008',
        estoque: 10,
        estoqueMinimo: 5.5
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque mínimo deve ser um número inteiro maior ou igual a 0'
    );
});

it('POST /produtos retorna 400 quando o estoque mínimo é texto', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-009',
        estoque: 10,
        estoqueMinimo: 'abc'
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque mínimo deve ser um número inteiro maior ou igual a 0'
    );
});

it('POST /produtos retorna 400 quando o nome não é informado', async function () {

    await sequelize.sync();

    const produto = {
        codigo: 'ROL-005',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Nome é obrigatório');
});

it('POST /produtos retorna 400 quando o nome é um número', async function () {

    await sequelize.sync();

    const produto = {
        nome: 123,
        codigo: 'ROL-010',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Nome é obrigatório');
});

it('POST /produtos retorna 400 quando o nome está vazio', async function () {

    await sequelize.sync();

    const produto = {
        nome: '',
        codigo: 'ROL-011',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Nome é obrigatório');
});

it('POST /produtos retorna 400 quando o nome possui apenas espaços', async function () {

    await sequelize.sync();

    const produto = {
        nome: '     ',
        codigo: 'ROL-012',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Nome é obrigatório');
});

it('POST /produtos retorna 201 quando o nome possui 255 caracteres após o trim', async function () {

    await sequelize.sync();

    const produto = {
        nome: '  ' + 'A'.repeat(255) + '  ',
        codigo: 'TESTE-POST-NOME-255',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(201);
    expect(resposta.body.nome).toBe('A'.repeat(255));
});

it('POST /produtos retorna 400 quando o nome possui 256 caracteres após o trim', async function () {

    await sequelize.sync();

    const produto = {
        nome: '  ' + 'A'.repeat(256) + '  ',
        codigo: 'ROL-013',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Nome deve ter no máximo 255 caracteres'
    );
});

it('POST /produtos retorna 400 quando o código não é informado', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Código é obrigatório');
});

it('POST /produtos retorna 400 quando o código é um número', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 123,
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Código é obrigatório');
});

it('POST /produtos retorna 400 quando o código está vazio', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: '',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Código é obrigatório');
});

it('POST /produtos retorna 400 quando o código possui apenas espaços', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: '     ',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Código é obrigatório');
});

it('POST /produtos retorna 201 quando o código possui 255 caracteres após o trim', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: '  ' + 'A'.repeat(255) + '  ',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(201);
    expect(resposta.body.codigo).toBe('A'.repeat(255));
});

it('POST /produtos retorna 400 quando o código possui 256 caracteres após o trim', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: '  ' + 'A'.repeat(256) + '  ',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Código deve ter no máximo 255 caracteres'
    );
});

it('POST /produtos retorna 409 quando o código já existe', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-DUP-001',
        estoque: 10,
        estoqueMinimo: 0
    };

    await Produto.create(produto);

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(409);
    expect(resposta.body.mensagem).toBe(
        'Já existe um produto com este código'
    );
});

it('POST /produtos retorna 201 quando a descrição está ausente', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-POST-DESC-001',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(201);
});

it('POST /produtos retorna 201 quando a descrição é nula', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-POST-DESC-002',
        descricao: null,
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(201);
});

it('POST /produtos retorna 400 quando a descrição não é texto', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-014',
        descricao: 123,
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Descrição deve ser um texto');
});

it('POST /produtos retorna 201 quando a descrição possui 255 caracteres', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-POST-DESC-003',
        descricao: 'A'.repeat(255),
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(201);
    expect(resposta.body.descricao).toBe(produto.descricao);
});

it('POST /produtos retorna 400 quando a descrição possui 256 caracteres', async function () {

    await sequelize.sync();

    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-015',
        descricao: 'A'.repeat(256),
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Descrição deve ter no máximo 255 caracteres'
    );
});

//=======================================
// VALIDAÇÕES GET
//=======================================

it('GET /produtos retorna 200 com uma lista vazia', async function () {
    await Produto.destroy({ where: {} });

    const resposta = await request(app)
        .get('/produtos');

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual([]);
});

it('GET /produtos retorna os produtos do mais recente para o mais antigo', async function () {
    await Produto.destroy({ where: {} });

    const produto1 = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-GET-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const produto2 = await Produto.create({
        nome: 'Parafuso',
        codigo: 'TESTE-GET-002',
        estoque: 200,
        estoqueMinimo: 20
    });

    const resposta = await request(app)
        .get('/produtos');

    expect(resposta.status).toBe(200);
    expect(resposta.body.length).toBe(2);
    expect(resposta.body[0].id).toBe(produto1.id);
    expect(resposta.body[1].id).toBe(produto2.id);
});

it('GET /produtos/:id retorna 200 quando o produto existe', async function () {
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-BUSCA-001',
        descricao: 'Rolamento industrial',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .get('/produtos/' + produto.id);

    expect(resposta.status).toBe(200);
    expect(resposta.body.id).toBe(produto.id);
    expect(resposta.body.nome).toBe(produto.nome);
    expect(resposta.body.codigo).toBe(produto.codigo);
    expect(resposta.body.descricao).toBe(produto.descricao);
    expect(resposta.body.estoque).toBe(produto.estoque);
    expect(resposta.body.estoqueMinimo).toBe(produto.estoqueMinimo);
});

it('GET /produtos/:id retorna 400 quando o ID não é numérico', async function () {
    const id = 'abc';

    const resposta = await request(app)
        .get('/produtos/' + id);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('GET /produtos/:id retorna 400 quando o ID é fracionário', async function () {
    const id = 1.5;

    const resposta = await request(app)
        .get('/produtos/' + id);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('GET /produtos/:id retorna 400 quando o ID é zero', async function () {
    const id = 0;

    const resposta = await request(app)
        .get('/produtos/' + id);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('GET /produtos/:id retorna 400 quando o ID é negativo', async function () {
    const id = -1;

    const resposta = await request(app)
        .get('/produtos/' + id);

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('GET /produtos/:id retorna 404 quando o produto não existe', async function () {
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-BUSCA-404',
        estoque: 100,
        estoqueMinimo: 10
    });

    const idInexistente = produto.id;
    await Produto.destroy({ where: { id: idInexistente } });

    const resposta = await request(app)
        .get('/produtos/' + idInexistente);

    expect(resposta.status).toBe(404);
    expect(resposta.body.mensagem).toBe('Produto não encontrado');
});

//=======================================
// VALIDAÇÕES PUT
//=======================================

it('PUT /produtos/:id retorna 400 quando o ID não é numérico', async function () {

    await sequelize.sync();

    const resposta = await request(app)
        .put('/produtos/abc')
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-ID-001',
            descricao: 'Rolamento industrial',
            estoqueMinimo: 0
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('PUT /produtos/:id retorna 400 quando o ID é fracionário', async function () {

    await sequelize.sync();

    const resposta = await request(app)
        .put('/produtos/1.5')
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-ID-002',
            descricao: 'Rolamento industrial',
            estoqueMinimo: 0
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('PUT /produtos/:id retorna 400 quando o ID é zero', async function () {

    await sequelize.sync();

    const resposta = await request(app)
        .put('/produtos/0')
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-ID-003',
            estoqueMinimo: 0
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('PUT /produtos/:id retorna 400 quando o ID é negativo', async function () {

    await sequelize.sync();

    const resposta = await request(app)
        .put('/produtos/-1')
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-ID-004',
            estoqueMinimo: 0
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('PUT /produtos/:id retorna 400 quando o estoque é informado', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-ESTOQUE-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-ESTOQUE-001',
            estoque: 50,
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque não pode ser alterado por esta operação'
    );
});

it('PUT /produtos/:id retorna 400 quando o nome não é informado', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-NOME-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            codigo: 'TESTE-PUT-NOME-001',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Nome é obrigatório');
});

it('PUT /produtos/:id retorna 400 quando o nome é um número', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-NOME-003',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 123,
            codigo: 'TESTE-PUT-NOME-003',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Nome é obrigatório');
});

it('PUT /produtos/:id retorna 400 quando o nome está vazio', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-NOME-004',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: '',
            codigo: 'TESTE-PUT-NOME-004',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Nome é obrigatório');
});

it('PUT /produtos/:id retorna 400 quando o nome possui apenas espaços', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-NOME-005',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: '     ',
            codigo: 'TESTE-PUT-NOME-005',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Nome é obrigatório');
});

it('PUT /produtos/:id retorna 400 quando o nome tem mais de 255 caracteres', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-NOME-002',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'a'.repeat(256),
            codigo: 'TESTE-PUT-NOME-002',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Nome deve ter no máximo 255 caracteres'
    );
});

it('PUT /produtos/:id retorna 200 quando o nome possui 255 caracteres após o trim', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-NOME-006',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: '  ' + 'A'.repeat(255) + '  ',
            codigo: 'TESTE-PUT-NOME-006',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(200);
    expect(resposta.body.nome).toBe('A'.repeat(255));
});

it('PUT /produtos/:id retorna 400 quando o nome possui 256 caracteres após o trim', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-NOME-007',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: '  ' + 'A'.repeat(256) + '  ',
            codigo: 'TESTE-PUT-NOME-007',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Nome deve ter no máximo 255 caracteres'
    );
});

it('PUT /produtos/:id retorna 400 quando o código não é informado', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-COD-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Código é obrigatório');
});

it('PUT /produtos/:id retorna 400 quando o código é um número', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-COD-003',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 123,
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Código é obrigatório');
});

it('PUT /produtos/:id retorna 400 quando o código está vazio', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-COD-004',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: '',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Código é obrigatório');
});

it('PUT /produtos/:id retorna 400 quando o código possui apenas espaços', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-COD-005',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: '     ',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Código é obrigatório');
});

it('PUT /produtos/:id retorna 400 quando o código tem mais de 255 caracteres', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-COD-002',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'a'.repeat(256),
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Código deve ter no máximo 255 caracteres'
    );
});

it('PUT /produtos/:id retorna 200 quando o código possui 255 caracteres após o trim', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-COD-006',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: '  ' + 'B'.repeat(255) + '  ',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(200);
    expect(resposta.body.codigo).toBe('B'.repeat(255));
});

it('PUT /produtos/:id retorna 400 quando o código possui 256 caracteres após o trim', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-COD-007',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: '  ' + 'B'.repeat(256) + '  ',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Código deve ter no máximo 255 caracteres'
    );
});

it('PUT /produtos/:id retorna 400 quando a descrição não é texto', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-DESC-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-DESC-001',
            descricao: 123,
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('Descrição deve ser um texto');
});

it('PUT /produtos/:id retorna 400 quando a descrição tem mais de 255 caracteres', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-DESC-002',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-DESC-002',
            descricao: 'a'.repeat(256),
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Descrição deve ter no máximo 255 caracteres'
    );
});

it('PUT /produtos/:id retorna 200 quando a descrição está ausente', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-DESC-003',
        descricao: 'Descrição original',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-DESC-003',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(200);
});

it('PUT /produtos/:id retorna 200 quando a descrição é nula', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-DESC-004',
        descricao: 'Descrição original',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-DESC-004',
            descricao: null,
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(200);
    expect(resposta.body.descricao).toBeNull();
});

it('PUT /produtos/:id retorna 200 quando a descrição possui 255 caracteres', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-DESC-005',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-DESC-005',
            descricao: 'A'.repeat(255),
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(200);
    expect(resposta.body.descricao).toBe('A'.repeat(255));
});

it('PUT /produtos/:id retorna 400 quando o estoque mínimo está ausente', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-MIN-002',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-MIN-002'
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque mínimo deve ser um número inteiro maior ou igual a 0'
    );
});

it('PUT /produtos/:id retorna 400 quando o estoque mínimo é fracionário', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-MIN-003',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-MIN-003',
            estoqueMinimo: 5.5
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque mínimo deve ser um número inteiro maior ou igual a 0'
    );
});

it('PUT /produtos/:id retorna 400 quando o estoque mínimo é texto', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-MIN-004',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-MIN-004',
            estoqueMinimo: 'abc'
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque mínimo deve ser um número inteiro maior ou igual a 0'
    );
});

it('PUT /produtos/:id retorna 400 quando o estoque mínimo é negativo', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-MIN-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-MIN-001',
            estoqueMinimo: -5
        });

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque mínimo deve ser um número inteiro maior ou igual a 0'
    );
});

it('PUT /produtos/:id retorna 200 quando o estoque mínimo é zero', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-MIN-005',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-MIN-005',
            estoqueMinimo: 0
        });

    expect(resposta.status).toBe(200);
    expect(resposta.body.estoqueMinimo).toBe(0);
});

it('PUT /produtos/:id retorna 404 quando o produto não existe', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-404-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const idInexistente = produto.id;
    await Produto.destroy({ where: { id: idInexistente } });

    const resposta = await request(app)
        .put('/produtos/' + idInexistente)
        .send({
            nome: 'Rolamento',
            codigo: 'TESTE-PUT-404-001',
            estoqueMinimo: 10
        });

    expect(resposta.status).toBe(404);
    expect(resposta.body.mensagem).toBe('Produto não encontrado');
});

it('PUT /produtos/:id retorna 409 quando o código pertence a outro produto', async function () {

    await sequelize.sync();

    await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-409-EXISTENTE',
        estoque: 100,
        estoqueMinimo: 10
    });

    const produto = await Produto.create({
        nome: 'Parafuso',
        codigo: 'TESTE-PUT-409-002',
        estoque: 200,
        estoqueMinimo: 20
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Parafuso',
            codigo: 'TESTE-PUT-409-EXISTENTE',
            estoqueMinimo: 20
        });

    expect(resposta.status).toBe(409);
    expect(resposta.body.mensagem).toBe(
        'Já existe um produto com este código'
    );
});

it('PUT /produtos/:id retorna 200 quando mantém o próprio código', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-200-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Rolamento de esferas',
            codigo: 'TESTE-PUT-200-001',
            descricao: 'Rolamento de esferas industrial',
            estoqueMinimo: 15
        });

    expect(resposta.status).toBe(200);
    expect(resposta.body.estoqueMinimo).toBe(15);
});

it('PUT /produtos/:id retorna 200 e grava a atualização no banco', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-INT-001',
        estoque: 10,
        estoqueMinimo: 2
    });

    const dados = {
        nome: 'Rolamento de esferas',
        codigo: 'TESTE-PUT-INT-001',
        descricao: 'Rolamento de esferas industrial',
        estoqueMinimo: 4
    };

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send(dados);

    expect(resposta.status).toBe(200);

    const salvo = await Produto.findByPk(produto.id);
    expect(salvo).not.toBeNull();
    expect(salvo.nome).toBe(dados.nome);
    expect(salvo.codigo).toBe(dados.codigo);
    expect(salvo.descricao).toBe(dados.descricao);
    expect(salvo.estoqueMinimo).toBe(dados.estoqueMinimo);
    expect(salvo.estoque).toBe(10);
});

it('PUT /produtos/:id preserva os dados após uma atualização inválida', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-PUT-030',
        descricao: 'Descrição original',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .put('/produtos/' + produto.id)
        .send({
            nome: 'Novo rolamento',
            codigo: 'TESTE-PUT-031',
            descricao: 'Nova descrição',
            estoqueMinimo: -1
        });

    const consulta = await request(app)
        .get('/produtos/' + produto.id);

    expect(resposta.status).toBe(400);
    expect(consulta.status).toBe(200);
    expect(consulta.body.nome).toBe(produto.nome);
    expect(consulta.body.codigo).toBe(produto.codigo);
    expect(consulta.body.descricao).toBe(produto.descricao);
    expect(consulta.body.estoque).toBe(produto.estoque);
    expect(consulta.body.estoqueMinimo).toBe(produto.estoqueMinimo);
});

//=======================================
// VALIDAÇÕES DELETE
//=======================================

it('DELETE /produtos/:id retorna 204 quando o produto é excluído', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-DELETE-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const resposta = await request(app)
        .delete('/produtos/' + produto.id);

    const consulta = await request(app)
        .get('/produtos/' + produto.id);

    expect(resposta.status).toBe(204);
    expect(resposta.text).toBe('');
    expect(consulta.status).toBe(404);

    const salvo = await Produto.findByPk(produto.id);
    expect(salvo).toBeNull();
});

it('DELETE /produtos/:id retorna 400 quando o ID não é numérico', async function () {

    await sequelize.sync();

    const resposta = await request(app)
        .delete('/produtos/abc');

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('DELETE /produtos/:id retorna 400 quando o ID é fracionário', async function () {

    await sequelize.sync();

    const resposta = await request(app)
        .delete('/produtos/1.5');

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('DELETE /produtos/:id retorna 400 quando o ID é zero', async function () {

    await sequelize.sync();

    const resposta = await request(app)
        .delete('/produtos/0');

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('DELETE /produtos/:id retorna 400 quando o ID é negativo', async function () {

    await sequelize.sync();

    const resposta = await request(app)
        .delete('/produtos/-1');

    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe('ID inválido');
});

it('DELETE /produtos/:id retorna 404 quando o produto não existe', async function () {

    await sequelize.sync();

    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'TESTE-DELETE-002',
        estoque: 100,
        estoqueMinimo: 10
    });

    const idInexistente = produto.id;
    await Produto.destroy({ where: { id: idInexistente } });

    const resposta = await request(app)
        .delete('/produtos/' + idInexistente);

    expect(resposta.status).toBe(404);
    expect(resposta.body.mensagem).toBe('Produto não encontrado');
});