VOID AI — COMO INICIAR

IMPORTANTE:
Este projeto precisa de Node.js e de um servidor. O SPCK sozinho serve para editar
os arquivos, mas não executa o backend Node.js.

1. Extraia o ZIP.
2. Abra a pasta do projeto em um ambiente com Node.js.
3. Instale as dependências: npm install
4. Copie .env.example e renomeie a cópia para .env
5. Abra .env e coloque sua chave:
   OPENAI_API_KEY=sua_chave_secreta
6. Inicie: npm start
7. Abra no navegador: http://localhost:3000

SEGURANÇA:
- Nunca coloque sua chave de API no index.html.
- Nunca envie sua chave por mensagem ou publique o arquivo .env.
- Se a chave vazar, revogue-a no painel da plataforma e crie outra.

A cobrança da API é separada da assinatura do ChatGPT. Confira os limites e
a forma de pagamento no painel da plataforma antes de usar.
