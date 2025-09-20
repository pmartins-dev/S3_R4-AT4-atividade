Tarefa
3. Crie um arquivo eventos.json com eventos contendo campos id, nome, data.

Crie a rota GET /eventos que aceite um query parameter data para filtrar eventos em determinada data:
Exemplo: GET /eventos?data=2025-08-10.
responda status 200 com os eventos daquela data, ou 500 se ocorrer erro no try/catch.