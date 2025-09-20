const express = require('express');
const app = express();
const PORT = 8080;
const fs = require('fs');

app.get('/produtos', (req, res) => {

    try {
        // Lendo o arquivo JSON
        const data = fs.readFileSync('./produtos.json', 'utf-8');

        // Transformando o JSON em objeto JS
        let produtos = JSON.parse(data);

        const { nomeProduto, precoMin, precoMax } = req.query;

        if (
            (precoMin && isNaN(Number(precoMin))) ||
            (precoMax && isNaN(Number(precoMax)))
        ) {
           return res.status(400).json('preçoMin e preçoMax devem ser númericos') 
        }

        if (precoMin){
            produtos = produtos.filter(produto =>
                produto.preco >= precoMin)
        }

         if (precoMax){
            produtos = produtos.filter(produto =>
                produto.preco <= precoMax)
        }

        if (nomeProduto) {

            // filter vai manter somente os produtos que se atender a condição
            produtos = produtos.filter(produto =>
                produto.nome.toLowerCase() // converte para minusculo 
                    .includes(nomeProduto.toLowerCase())
            );
        }


        res.status(200).json(produtos);

    } catch (error) {
        console.error('Erro ao ler arquivo JSON', error);
        res.status(500).json({ message: 'Erro interno no servidor' });

    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});