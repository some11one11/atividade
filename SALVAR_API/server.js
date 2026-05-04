import express from 'express';
import pool from './db.js';
const app = express()
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Funcionando')
})

app.get('/livros', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT * FROM livros')
        res.json(resultado.rows)
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})

app.post('/livros', async (req, res) => {
    const { titulo, autor, ano_publicacao, disponivel } = req.body
    try {
        const resultado = await pool.query('INSERT INTO livros (titulo, autor, ano_publicacao, disponivel) VALUES ($1, $2, $3, $4) RETURNING *', [titulo, autor, ano_publicacao, disponivel])
        res.status(201).json(resultado.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})
app.get('/livros/:id', async (req, res) => {
    const { id } = req.params 
    try {
        const resultado = await pool.query('SELECT * FROM livros WHERE id = $1', [id])
        res.json(resultado.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})

app.put('/livros/:id', async (req, res) => {
    const { id } = req.params 
    const { titulo, autor, ano_publicacao, disponivel } = req.body
    try {
        const resultado = await pool.query('UPDATE livros SET titulo = $1, autor = $2, ano_publicacao = $3, disponivel = $4 WHERE id = $5 RETURNING *', [titulo, autor, ano_publicacao, disponivel, id])
        res.json(resultado.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})
app.get('/livros/autor/:autor', async (req, res) => {
    const { autor } = req.params
    try {
        const resultado = await pool.query('SELECT * FROM livros WHERE autor = $1', [autor])
        res.json(resultado.rows)
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})
app.delete('/livros/:id', async (req, res) => {
    const { id } = req.params
    try {
        await pool.query('DELETE FROM livros WHERE id = $1', [id])
        res.json({ message: 'Livro deletado ez' })
        res.status(204).send()
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})