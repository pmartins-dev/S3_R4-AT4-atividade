Tarefas:
1. Crie um arquivo usuarios.json com ao menos 5 usuários, contendo campos id, nome, email.

Implemente uma rota GET /usuarios que: 
leia este arquivo usando o módulo fs.
converta o conteúdo para objeto JavaScript.
retorne a lista completa de usuários com status 200.
utilize try...catch para capturar falhas de leitura ou parse e responder com status 500 caso ocorra erro.