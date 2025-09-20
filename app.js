const express = require('express');
const app = express();
const PORT = 8080;
const fs = require('fs');

app.get('/eventos', (req, res) => {

    try {
        // Lendo o arquivo JSON
        const data = fs.readFileSync('./eventos.json', 'utf-8');

        // Transformando o JSON em objeto JS
        let eventos = JSON.parse(data);

        

        const { dataInicial, dataFinal, dataFiltro } = req.query;
        
        // Validando se dataInicial é menor que dataFinal
        if(dataInicial >= dataFinal) {
            return res.status(400).json({ message: 'Data inicial deve ser menor que a data final' });
        }

        // Filtrando por intervalo de datas se ambas forem fornecidas
        if (dataInicial && dataFinal) {
            eventos = eventos.filter(evento => evento.data >= dataInicial && evento.data <= dataFinal);
        }

    
        // Filtrando por data específica se fornecida
        if (dataFiltro) {

            const eventosFiltrados = eventos.filter(evento => evento.data == dataFiltro);
            return res.status(200).json(eventosFiltrados);

        }

        return res.status(200).json(eventos);

    } catch (error) {
        console.error('Erro ao ler arquivo JSON', error);
        res.status(500).json({ message: 'Erro interno no servidor' });

    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});