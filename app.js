const express = require('express');
const app = express();
const PORT = 8080;
const fs = require('fs');

app.get('/usuarios', (req, res) => {

    try {
        // Lendo o arquivo JSON
        const data = fs.readFileSync('./usuarios.json', 'utf-8');

        // Transformando o JSON em objeto JS
        let usuarios = JSON.parse(data);

        const {nomeUsuario} = req.query;

        if (nomeUsuario) {
            // filter vai manter somente os produtos que se atender a condição
            usuarios = usuarios.filter(usuario =>
                usuario.nome.toLowerCase() // converte para minusculo 
                    .includes(nomeUsuario.toLowerCase()))

        }

        return res.status(200).json(usuarios);

    } catch (error) {
        console.error('Erro ao ler arquivo JSON', error);
        res.status(500).json({ message: 'Erro interno no servidor' });

    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});